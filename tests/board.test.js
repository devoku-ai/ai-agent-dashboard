const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { parseLog, summarize, parseTime } = require('../board.js');
const HEAD = 'agent,started,status,every_minutes,note\n';
const at = t => parseTime(t);

test('sample log puts the failed agent first, then the late one', () => {
  const log = fs.readFileSync(path.join(__dirname, '../examples/runs.csv'), 'utf8');
  const board = summarize(parseLog(log), at('2026-12-23 08:00'));
  assert.deepEqual(board.map(a => [a.agent, a.state]), [
    ['Parcel check', 'failed'], ['Order sync', 'late'], ['Bookkeeping', 'ok'],
    ['Competitor report', 'ok'], ['Support drafts', 'ok']]);
});
test('late starts after one and a half gaps', () => {
  const runs = parseLog(HEAD + 'A,2026-12-23 06:00,done,60,\n');
  assert.equal(summarize(runs, at('2026-12-23 07:30'))[0].state, 'ok');
  assert.equal(summarize(runs, at('2026-12-23 07:31'))[0].state, 'late');
});
test('an agent with no schedule is never late', () => {
  const runs = parseLog(HEAD + 'A,2026-01-01 06:00,done,,\n');
  assert.equal(summarize(runs, at('2026-12-23 08:00'))[0].state, 'ok');
});
test('a comma inside quotes stays in the note', () => {
  assert.equal(parseLog(HEAD + 'A,2026-12-23 06:00,done,60,"3 sent, 1 held"\n')[0].note, '3 sent, 1 held');
});
test('bad rows name the line', () => {
  assert.throws(() => parseLog('agent,status\n'), /missing column: started, every_minutes, note/);
  assert.throws(() => parseLog(HEAD + 'A,yesterday,done,60,\n'), /line 2: started must look like/);
  assert.throws(() => parseLog(HEAD + 'A,2026-02-30 06:00,done,60,\n'), /line 2: started/);
  assert.throws(() => parseLog(HEAD + 'A,2026-12-23 06:00,ok,60,\n'), /line 2: status must be done or failed/);
});
