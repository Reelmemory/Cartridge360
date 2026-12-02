import { FLOOR, HEIGHT, WIDTH, type Outpost } from '../../shared/outpost';

export function drawOutpost(ctx: CanvasRenderingContext2D, state: Outpost) {
  const box = (color: string, x: number, y: number, w: number, h: number) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };
  box('#14182d', 0, 0, WIDTH, HEIGHT);
  box('#e47762', 237, 36, 37, 32);
  box('#e47762', 243, 30, 25, 44);
  for (let i = 0; i < 32; i++) {
    box('#aab2a4', (i * 73 + 11) % WIDTH, (i * 29 + 8) % 130, 1, 1);
  }
  for (let i = 0; i < 20; i++) {
    const height = 18 + ((i * 17) % 35);
    box('#303952', i * 16, FLOOR - height, 16, height);
    box('#3e4b65', i * 16, FLOOR - height, 16, 3);
  }
  box('#a67356', 0, FLOOR, WIDTH, 4);
  box('#392f43', 0, FLOOR + 4, WIDTH, 26);
  for (let x = 0; x < WIDTH; x += 24) {
    box('#625064', x, FLOOR + 12, 13, 3);
    box('#4c3e54', x + 12, FLOOR + 24, 12, 3);
  }

  const { x, y, facing } = state;
  const armor = state.shield ? '#f6e098' : '#6ad1a0';
  box('#a8dbc2', x - 5, y - 25, 10, 8);
  box('#1d2938', x + (facing > 0 ? 1 : -5), y - 23, 4, 3);
  box(armor, x - 7, y - 17, 14, 12);
  box('#f3cc61', x + (facing > 0 ? 4 : -14), y - 12, 10, 4);
  box('#79a9cb', x - 7, y - 5, 5, 5);
  box('#79a9cb', x + 2, y - 5, 5, 5);

  for (const drone of state.drones) {
    box('#d55764', drone.x - 8, drone.y - 5, 16, 10);
    box('#ef9673', drone.x - 5, drone.y - 8, 10, 3);
    box('#ffd885', drone.x - 3, drone.y - 2, 6, 4);
    box('#a03e65', drone.x - 10, drone.y + 4, 4, 4);
    box('#a03e65', drone.x + 6, drone.y + 4, 4, 4);
  }
  for (const shot of state.shots) box('#fff0a3', shot.x - 2, shot.y, 5, 2);
}
