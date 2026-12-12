// Parity: the TS port must reproduce what JustHireMe's Python gate returned for the same leads (fixture recorded from Python).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fx from './jhm-gate-parity.json' with { type: 'json' };
import { evaluateLead } from './jhmGate.ts';

test('the worked example changes only the posting date across the seven-day cutoff', () => {
  const sample = fx.cases.find(c => c.name === 'good')!.lead;
  for (const [age, score, accepted, reason] of [
    [7, 91, true, 'fresh posting'], [8, 56, false, 'stale posting'], [-1, 56, false, 'no posting date'],
  ] as const) {
    const posted_date = age < 0 ? undefined : new Date(fx.now - age * 86_400_000).toISOString();
    const v = evaluateLead({ ...sample, posted_date }, { now: fx.now });
    assert.deepEqual([v.score, v.accepted, v.bar], [score, accepted, 60]);
    assert.ok(v.reason.includes(reason));
  }
});

for (const c of fx.cases) {
  test(`gate parity: ${c.name}`, () => {
    const got = evaluateLead(c.lead, { targetLevel: c.target, now: fx.now });
    assert.deepEqual({ accepted: got.accepted, score: got.score, reason: got.reason }, c.expect);
  });
}
