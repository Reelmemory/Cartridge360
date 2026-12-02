import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  dailyChallenge,
  DURATION,
  finished,
  FLOOR,
  INPUT,
  score,
  startOutpost,
  stepOutpost,
} from '../shared/outpost.ts';

void test('daily challenge is shared within a UTC day and rolls over at midnight', () => {
  const first = dailyChallenge(new Date('2026-12-02T00:00:00Z'));
  assert.deepEqual(first, dailyChallenge(new Date('2026-12-02T23:59:59.999Z')));
  const next = dailyChallenge(new Date(first.resetsAt));
  assert.equal(next.day, '2026-12-03');
  assert.notEqual(next.id, first.id);
  assert.notEqual(next.seed, first.seed);
});

void test('a seed and per-tick input reproduce the same run', () => {
  function play(seed: number) {
    const state = startOutpost(seed);
    while (!finished(state)) {
      const direction = state.tick % 120 < 60 ? INPUT.right : INPUT.left;
      stepOutpost(state, direction | INPUT.jump | INPUT.fire);
    }
    return state;
  }
  const result = play(0x12345678);
  assert.deepEqual(play(0x12345678), result);
  assert.notDeepEqual(play(0x87654321), result);
  assert.ok(result.tick <= DURATION);
  assert.equal(
    score(result),
    Math.floor(result.tick / 60) * 10 + result.hits * 100
  );
});

void test('movement, jumping and firing compose on the same tick', () => {
  const state = startOutpost(7);
  stepOutpost(state, INPUT.left | INPUT.jump | INPUT.fire);
  assert.ok(state.x < 160);
  assert.ok(state.y < FLOOR);
  assert.equal(state.shots.length, 1);
  assert.ok((state.shots[0]?.speed ?? 0) < 0);
});

void test('shots score once and taking a hit grants a short shield', () => {
  const state = startOutpost(7);
  state.drones.push({ x: 170, y: FLOOR - 9, speed: -1 });
  stepOutpost(state, INPUT.fire);
  assert.equal(state.hits, 1);
  assert.equal(score(state), 100);
  state.drones.push(
    { x: 160, y: FLOOR - 9, speed: -1 },
    { x: 162, y: FLOOR - 9, speed: -1 }
  );
  stepOutpost(state, 0);
  assert.equal(state.lives, 2);
  assert.equal(state.drones.length, 1);
  stepOutpost(state, 0);
  assert.equal(state.lives, 2);
});

void test('time and lives each end the run and prevent further scoring', () => {
  const state = startOutpost(7);
  state.tick = DURATION - 1;
  stepOutpost(state, 0);
  assert.ok(finished(state));
  assert.equal(score(state), 450);
  stepOutpost(state, INPUT.fire);
  assert.equal(state.tick, DURATION);
  const defeated = startOutpost(7);
  defeated.lives = 1;
  defeated.drones.push({ x: 160, y: FLOOR - 9, speed: -1 });
  stepOutpost(defeated, 0);
  assert.ok(finished(defeated));
});
