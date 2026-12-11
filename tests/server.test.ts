import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createRateLimiter } from '../server/rateLimit';
import { simulateRuleExtraction } from '../server/ruleExtraction';

test('fallback parser flags a destructive external action', () => {
  const [task] = simulateRuleExtraction('apagar os logs do servidor');
  assert.equal(task.hasExternalIntent, true);
  assert.equal(task.priority, 'Alta');
});

test('fallback parser does not invent deadlines', () => {
  const [task] = simulateRuleExtraction('organizar a estante');
  assert.equal(task.deadlineText, 'Sem prazo');
  assert.equal(task.deadlineISO, null);
});

test('rate limiter blocks above the limit and resets after the window', () => {
  let time = 0;
  const allow = createRateLimiter(2, 1000, () => time);
  assert.deepEqual([allow('a'), allow('a'), allow('a')], [true, true, false]);
  time = 1000;
  assert.equal(allow('a'), true);
});
