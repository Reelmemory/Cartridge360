export const WIDTH = 320;
export const HEIGHT = 240;
export const FLOOR = 210;
export const TICK_RATE = 60;
export const DURATION = 45 * TICK_RATE;
export const INPUT = { left: 1, right: 2, jump: 4, fire: 8 };

export type Challenge = {
  id: string;
  day: string;
  seed: number;
  resetsAt: string;
};

export function dailyChallenge(now: Date): Challenge {
  const day = now.toISOString().slice(0, 10);
  const dayNumber = Math.floor(now.getTime() / 86_400_000);
  return {
    id: `outpost-09-v1-${day}`,
    day,
    seed: Math.imul(dayNumber, 2654435761) >>> 0,
    resetsAt: new Date((dayNumber + 1) * 86_400_000).toISOString(),
  };
}

type Drone = { x: number; y: number; speed: number };
type Shot = { x: number; y: number; speed: number };

export function startOutpost(seed: number) {
  return {
    random: seed >>> 0,
    tick: 0,
    x: 160,
    y: FLOOR,
    velocity: 0,
    facing: 1,
    lives: 3,
    hits: 0,
    cooldown: 0,
    shield: 0,
    drones: new Array<Drone>(),
    shots: new Array<Shot>(),
  };
}

export type Outpost = ReturnType<typeof startOutpost>;

function random(state: Outpost) {
  state.random = (Math.imul(state.random, 1664525) + 1013904223) >>> 0;
  return state.random / 4294967296;
}

export function finished(state: Outpost) {
  return state.lives === 0 || state.tick >= DURATION;
}

export function score(state: Outpost) {
  return Math.floor(state.tick / TICK_RATE) * 10 + state.hits * 100;
}

export function stepOutpost(state: Outpost, input: number) {
  if (finished(state)) return;
  state.tick++;
  const direction =
    Number(Boolean(input & INPUT.right)) - Number(Boolean(input & INPUT.left));
  if (direction) state.facing = direction;
  state.x = Math.max(9, Math.min(WIDTH - 9, state.x + direction * 2.6));
  if (state.y === FLOOR && input & INPUT.jump) state.velocity = -7;
  state.y = Math.min(FLOOR, state.y + state.velocity);
  state.velocity = state.y === FLOOR ? 0 : state.velocity + 0.36;

  state.cooldown = Math.max(0, state.cooldown - 1);
  state.shield = Math.max(0, state.shield - 1);
  if (input & INPUT.fire && state.cooldown === 0) {
    state.shots.push({
      x: state.x + state.facing * 9,
      y: state.y - 9,
      speed: state.facing * 6,
    });
    state.cooldown = 12;
  }

  const wave = Math.floor(state.tick / (15 * TICK_RATE));
  if (state.tick === 45 || state.tick % (100 - wave * 15) === 0) {
    const side = random(state) < 0.5 ? 1 : -1;
    state.drones.push({
      x: side === 1 ? -10 : WIDTH + 10,
      y: FLOOR - 8 - (random(state) < 0.3 ? 28 : 0),
      speed: side * (0.8 + wave * 0.25 + random(state) * 0.4),
    });
  }

  state.drones = state.drones.filter((drone) => {
    drone.x += drone.speed;
    const shot = state.shots.findIndex(
      (item) =>
        Math.abs(item.x - drone.x) < 10 && Math.abs(item.y - drone.y) < 8
    );
    if (shot !== -1) {
      state.shots.splice(shot, 1);
      state.hits++;
      return false;
    }
    if (
      !state.shield &&
      Math.abs(state.x - drone.x) < 15 &&
      Math.abs(state.y - 9 - drone.y) < 14
    ) {
      state.lives--;
      state.shield = 90;
      return false;
    }
    return drone.x > -16 && drone.x < WIDTH + 16;
  });
  state.shots = state.shots.filter((shot) => {
    shot.x += shot.speed;
    return shot.x > 0 && shot.x < WIDTH;
  });
}
