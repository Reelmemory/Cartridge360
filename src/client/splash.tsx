import './index.css';
import { requestExpandedMode } from '@devvit/web/client';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

export function Splash() {
  return (
    <main className="cabinet splash">
      <section className="disc">
        <header className="title-strip">
          CARTRIDGE 360 <span>DVD / GAME</span>
        </header>
        <h1>DAILY GAME DISC</h1>
        <button
          className="disc-row"
          onClick={(event) => requestExpandedMode(event.nativeEvent, 'game')}
        >
          <span aria-hidden="true">▶</span> 001 OUTPOST 09 <span>PLAY</span>
        </button>
        <footer className="disc-footer">
          <span>PRESS START</span>
          <span>01 / 01</span>
        </footer>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Splash />
  </StrictMode>
);
