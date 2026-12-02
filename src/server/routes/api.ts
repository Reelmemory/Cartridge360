import { Hono } from 'hono';
import { dailyChallenge } from '../../shared/outpost';

export const api = new Hono();

api.get('/daily', (c) => {
  c.header('Cache-Control', 'no-store');
  return c.json(dailyChallenge(new Date()));
});
