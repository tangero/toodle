import { describe, expect, it } from 'vitest';
import { stateOf } from '../src/lib/next-lesson';

describe('stav odkazu na další lekci', () => {
  it('naposledy odeslaná lekce u aktivního nebo zaseknutého zápisu je připravená', () => {
    expect(stateOf({ status: 'active' }, 3, 3)).toBe('ready');
    expect(stateOf({ status: 'stalled' }, 1, 1)).toBe('ready');
  });

  it('starší odkaz už nic nepošle', () => {
    expect(stateOf({ status: 'active' }, 2, 3)).toBe('already-sent');
  });

  it('dokončený kurz a pozastavený nebo zrušený zápis nic nepošlou', () => {
    expect(stateOf({ status: 'completed' }, 10, 10)).toBe('completed');
    expect(stateOf({ status: 'paused' }, 3, 3)).toBe('inactive');
    expect(stateOf({ status: 'cancelled' }, 3, 3)).toBe('inactive');
  });
});
