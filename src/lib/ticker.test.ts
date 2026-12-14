import { expect, it } from 'vitest';
import { nextStop, wrap } from './ticker.ts';

it('첫 카드와 마지막 카드 사이에서 양방향으로 이어집니다', () => {
  expect(wrap(-0.25, 5)).toBe(4.75);
  expect(wrap(5.25, 5)).toBe(0.25);
  expect(wrap(-10, 5)).toBe(0);
});
it('중간에서 수동으로 이동하면 해당 방향의 첫 카드에 정렬합니다', () => {
  expect(nextStop(1.4, 1)).toBe(2);
  expect(nextStop(1.4, -1)).toBe(1);
  expect(nextStop(0, -1)).toBe(-1);
  expect(nextStop(4.999, 1)).toBe(6);
});
