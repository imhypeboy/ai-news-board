import { describe, expect, it } from 'vitest';
import { beginVisit, parseReadingState, toggleRead } from './reading-state.ts';

const first = '2026-11-03T00:00:00Z';
const next = '2026-11-04T00:00:00Z';

describe('local reading history', () => {
  it('starts with a baseline and does not mark anything read on a first visit', () => {
    const visit = beginVisit(null, ['openai-new'], first);
    expect(visit.newIds).toEqual([]);
    expect(visit.previousVisit).toBeNull();
    expect(visit.state.readIds).toEqual([]);
  });

  it('detects a newly collected ID regardless of order and keeps read flags for retained items', () => {
    let state = beginVisit(null, ['openai-existing', 'openai-expired'], first).state;
    state = toggleRead(toggleRead(state, 'openai-existing'), 'openai-expired');
    const visit = beginVisit(parseReadingState(JSON.stringify(state)), ['openai-existing', 'google-backfilled'], next);
    expect(visit.previousVisit).toBe(first);
    expect(visit.newIds).toEqual(['google-backfilled']);
    expect(visit.state.readIds).toEqual(['openai-existing']);
    expect(toggleRead(visit.state, 'openai-existing').readIds).toEqual([]);
    expect(toggleRead(visit.state, 'openai-expired')).toBe(visit.state);
  });

  it('recovers from invalid and unsupported storage', () => {
    expect(parseReadingState('{broken')).toBeNull();
    expect(parseReadingState(JSON.stringify({version: 2, visitedAt: first, knownIds: [], readIds: []}))).toBeNull();
    expect(parseReadingState(JSON.stringify({
      version: 1, visitedAt: first, knownIds: ['google-valid', 'google-valid', null], readIds: [12],
    }))).toMatchObject({knownIds: ['google-valid'], readIds: []});
  });
});
