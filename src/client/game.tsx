import './index.css';
import { context, navigateTo } from '@devvit/web/client';
import {
  StrictMode,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from 'react';
import { createRoot } from 'react-dom/client';
import {
  DURATION,
  HEIGHT,
  INPUT,
  TICK_RATE,
  WIDTH,
  finished,
  score,
  startOutpost,
  stepOutpost,
  type Challenge,
} from '../shared/outpost';
import { drawOutpost } from './games/drawOutpost';

const keys = new Map([
  ['ArrowLeft', INPUT.left],
  ['ArrowRight', INPUT.right],
  ['ArrowUp', INPUT.jump],
  ['KeyZ', INPUT.jump],
  ['Space', INPUT.fire],
  ['KeyX', INPUT.fire],
]);

function readMute() {
  try {
    return localStorage.getItem('cartridge360:audio') !== 'on';
  } catch {
    return true;
  }
}

export function App() {
  const [challenge, setChallenge] = useState<Challenge>();
  const [mode, setMode] = useState<'practice' | 'daily'>();
  const [scene, setScene] = useState<
    'menu' | 'boot' | 'play' | 'pause' | 'result'
  >('menu');
  const [selection, setSelection] = useState(0);
  const [muted, setMuted] = useState(readMute);
  const [hud, setHud] = useState({ points: 0, seconds: 45, lives: 3 });
  const canvas = useRef<HTMLCanvasElement>(null);
  const menuButtons = useRef<Array<HTMLButtonElement | null>>([]);
  const game = useRef(startOutpost(0));
  const held = useRef(new Map<string, number>());
  const audio = useRef<AudioContext | undefined>(undefined);

  useEffect(() => {
    let active = true;
    const refresh = async () => {
      try {
        const response = await fetch('/api/daily', { cache: 'no-store' });
        if (
          !response.ok ||
          !response.headers.get('content-type')?.includes('application/json')
        )
          throw new Error();
        const daily: Challenge = await response.json();
        if (active) setChallenge(daily);
      } catch {
        if (active) setChallenge(undefined);
      }
    };
    void refresh();
    const interval = window.setInterval(() => void refresh(), 60_000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  function chime(enabled: boolean) {
    if (!enabled || !window.AudioContext) return;
    try {
      const sound = audio.current ?? new AudioContext();
      audio.current = sound;
      void sound.resume().catch(() => undefined);
      const gain = sound.createGain();
      gain.gain.setValueAtTime(0.045, sound.currentTime);
      gain.connect(sound.destination);
      for (const [index, pitch] of [392, 587, 784].entries()) {
        const oscillator = sound.createOscillator();
        oscillator.type = 'triangle';
        oscillator.frequency.value = pitch;
        oscillator.connect(gain);
        oscillator.start(sound.currentTime + index * 0.07);
        oscillator.stop(sound.currentTime + index * 0.07 + 0.08);
      }
    } catch {
      // Playback may be unavailable in the host WebView.
    }
  }

  function toggleAudio() {
    setMuted(!muted);
    try {
      localStorage.setItem('cartridge360:audio', muted ? 'on' : 'off');
    } catch {
      // Audio still works for this session without storage.
    }
    chime(muted);
  }

  function start(next: 'practice' | 'daily') {
    if (next === 'daily' && !challenge) return;
    held.current.clear();
    game.current = startOutpost(
      next === 'daily' && challenge
        ? challenge.seed
        : Math.floor(Math.random() * 4294967296)
    );
    setMode(next);
    setHud({ points: 0, seconds: 45, lives: 3 });
    setScene(
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'play'
        : 'boot'
    );
    chime(!muted);
  }

  useEffect(() => {
    if (scene !== 'boot') return;
    const timer = window.setTimeout(() => setScene('play'), 440);
    return () => window.clearTimeout(timer);
  }, [scene]);

  useEffect(() => {
    const clear = () => held.current.clear();
    const pause = () => {
      clear();
      setScene((current) => (current === 'play' ? 'pause' : current));
    };
    const onVisibility = () => {
      if (document.hidden) pause();
    };
    const down = (event: KeyboardEvent) => {
      if (
        scene === 'menu' &&
        (event.code === 'ArrowUp' || event.code === 'ArrowDown')
      ) {
        event.preventDefault();
        const next = challenge ? 1 - selection : 1;
        setSelection(next);
        menuButtons.current[next]?.focus();
      }
      if (
        scene === 'menu' &&
        event.code === 'Enter' &&
        !(event.target instanceof HTMLButtonElement)
      ) {
        event.preventDefault();
        menuButtons.current[challenge ? selection : 1]?.click();
      }
      if (
        scene === 'boot' &&
        (event.code === 'Enter' || event.code === 'Escape')
      ) {
        event.preventDefault();
        setScene('play');
      }
      if (
        (scene === 'play' || scene === 'pause') &&
        event.code === 'Escape' &&
        !event.repeat
      ) {
        event.preventDefault();
        clear();
        setScene(scene === 'play' ? 'pause' : 'play');
      }
      const action = keys.get(event.code);
      if (
        scene !== 'play' ||
        !action ||
        (event.code === 'Space' && event.target instanceof HTMLButtonElement)
      )
        return;
      event.preventDefault();
      held.current.set(event.code, action);
    };
    const up = (event: KeyboardEvent) => held.current.delete(event.code);
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', pause);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      clear();
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', pause);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [challenge, scene, selection]);

  useEffect(() => {
    if (scene !== 'play') return;
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) return;
    const state = game.current;
    const tickMs = 1000 / TICK_RATE;
    let frame = 0;
    let previous = performance.now();
    let remainder = 0;
    let previousHud = '';
    function animate(now: number) {
      if (!ctx) return;
      remainder += Math.min(100, now - previous);
      previous = now;
      while (remainder >= tickMs && !finished(state)) {
        let input = 0;
        for (const action of held.current.values()) input |= action;
        stepOutpost(state, input);
        remainder -= tickMs;
      }
      drawOutpost(ctx, state);
      const points = score(state);
      const seconds = Math.ceil((DURATION - state.tick) / TICK_RATE);
      const key = `${points}/${seconds}/${state.lives}`;
      if (key !== previousHud) {
        previousHud = key;
        setHud({ points, seconds, lives: state.lives });
      }
      if (finished(state)) {
        held.current.clear();
        setScene('result');
      } else {
        frame = requestAnimationFrame(animate);
      }
    }
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [scene]);

  function press(event: PointerEvent<HTMLButtonElement>, action: number) {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    held.current.set(`pointer-${event.pointerId}`, action);
    event.currentTarget.dataset.pressed = 'true';
  }

  function release(event: PointerEvent<HTMLButtonElement>) {
    held.current.delete(`pointer-${event.pointerId}`);
    delete event.currentTarget.dataset.pressed;
  }

  function control(label: string, accessibleName: string, action: number) {
    return (
      <button
        className="pad"
        aria-label={accessibleName}
        disabled={scene !== 'play'}
        onPointerDown={(event) => press(event, action)}
        onPointerUp={release}
        onPointerCancel={release}
        onLostPointerCapture={release}
      >
        {label}
      </button>
    );
  }

  const inGame = scene === 'play' || scene === 'pause';
  const postId = context?.postId;
  return (
    <main className="cabinet">
      <div className="screen">
        {scene === 'menu' && (
          <section className="disc">
            <header className="title-strip">
              CARTRIDGE 360 <span>DVD / GAME</span>
            </header>
            <h1>DAILY GAME DISC</h1>
            <button
              className="disc-row"
              disabled={!challenge}
              ref={(node) => {
                menuButtons.current[0] = node;
              }}
              onFocus={() => setSelection(0)}
              onClick={() => start('daily')}
            >
              <span aria-hidden="true">{selection === 0 ? '▶' : ' '}</span> 001
              OUTPOST 09 <span>TODAY</span>
            </button>
            <button
              className="disc-row"
              ref={(node) => {
                menuButtons.current[1] = node;
              }}
              onFocus={() => setSelection(1)}
              onClick={() => start('practice')}
            >
              <span aria-hidden="true">{selection === 1 ? '▶' : ' '}</span>{' '}
              PRACTICE <span>FREE PLAY</span>
            </button>
            <footer className="disc-footer">
              <span>
                {challenge
                  ? `${challenge.day} · RESET 00:00 UTC`
                  : 'DAILY UNAVAILABLE'}
              </span>
              <span>01 / 01</span>
            </footer>
          </section>
        )}
        {scene === 'boot' && (
          <section className="disc boot">
            <header className="title-strip">
              CARTRIDGE 360 <span>DVD / GAME</span>
            </header>
            <h1>READING DISC</h1>
            <button className="action" onClick={() => setScene('play')}>
              Skip
            </button>
          </section>
        )}
        {inGame && (
          <div className="play-screen">
            <canvas
              ref={canvas}
              width={WIDTH}
              height={HEIGHT}
              aria-label="Outpost 09 battlefield"
            />
            <div className="hud">
              <span>PTS {hud.points}</span>
              <span>{hud.seconds}s</span>
              <span>HP {hud.lives}</span>
            </div>
            {scene === 'pause' && (
              <div className="overlay">
                <h1>PAUSED</h1>
                <button className="action" onClick={() => setScene('play')}>
                  Resume
                </button>
                <button className="action" onClick={() => setScene('menu')}>
                  Disc menu
                </button>
              </div>
            )}
          </div>
        )}
        {scene === 'result' && (
          <section className="disc result">
            <header className="title-strip">
              OUTPOST 09 <span>{mode === 'daily' ? 'DAILY' : 'PRACTICE'}</span>
            </header>
            <h1>{hud.lives ? 'OUTPOST HELD' : 'SIGNAL LOST'}</h1>
            <p className="score">{hud.points} PTS</p>
            <p>Unranked run</p>
            <div className="result-actions">
              <button
                className="action"
                onClick={() => start(mode ?? 'practice')}
              >
                Retry
              </button>
              <button className="action" onClick={() => setScene('menu')}>
                Disc menu
              </button>
            </div>
          </section>
        )}
      </div>
      <div className="toolbar">
        <button className="action" aria-pressed={!muted} onClick={toggleAudio}>
          Sound {muted ? 'off' : 'on'}
        </button>
        {inGame ? (
          <button
            className="action"
            onClick={() => {
              held.current.clear();
              setScene(scene === 'play' ? 'pause' : 'play');
            }}
          >
            {scene === 'play' ? 'Pause' : 'Resume'}
          </button>
        ) : (
          postId && (
            <button
              className="action"
              onClick={() =>
                navigateTo(
                  `https://www.reddit.com/comments/${postId.replace(/^t3_/, '')}/`
                )
              }
            >
              Reddit discussion
            </button>
          )
        )}
      </div>
      {inGame && (
        <>
          <div className="controller">
            <div>
              {control('◀', 'Move left', INPUT.left)}
              {control('▶', 'Move right', INPUT.right)}
            </div>
            <div>
              {control('B', 'Jump', INPUT.jump)}
              {control('A', 'Fire', INPUT.fire)}
            </div>
          </div>
          <p className="hint">← → move · ↑ / Z jump · X / Space fire</p>
        </>
      )}
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
