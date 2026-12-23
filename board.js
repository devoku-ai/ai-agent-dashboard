// Reads a run log and works out which agents need a person. No dependencies.
(function (root) {
  const COLUMNS = ['agent', 'started', 'status', 'every_minutes', 'note'];
  const LATE_AFTER = 1.5; // gaps without a new row before an agent counts as late

  function splitLine(line) {
    const cells = [];
    let cell = '', quoted = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (quoted && c === '"' && line[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = !quoted;
      else if (c === ',' && !quoted) { cells.push(cell.trim()); cell = ''; }
      else cell += c;
    }
    cells.push(cell.trim());
    return cells;
  }

  function parseTime(text) {
    const m = /^(\d{4})-(\d\d)-(\d\d)[ T](\d\d):(\d\d)$/.exec(text);
    if (!m) return null;
    const [y, mo, d, h, mi] = m.slice(1).map(Number);
    const t = new Date(y, mo - 1, d, h, mi);
    const same = t.getFullYear() === y && t.getMonth() === mo - 1 && t.getDate() === d && t.getHours() === h && t.getMinutes() === mi;
    return same ? t : null;
  }

  function parseLog(text) {
    const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/);
    const head = splitLine(lines[0] || '').map(h => h.toLowerCase());
    const missing = COLUMNS.filter(c => !head.includes(c));
    if (missing.length) throw new Error('missing column: ' + missing.join(', '));
    const runs = [];
    lines.slice(1).forEach((line, i) => {
      if (!line.trim()) return;
      const cells = splitLine(line);
      const row = Object.fromEntries(COLUMNS.map(c => [c, cells[head.indexOf(c)] || '']));
      const at = 'line ' + (i + 2) + ': ';
      const started = parseTime(row.started);
      const every = row.every_minutes === '' ? 0 : Number(row.every_minutes);
      if (!row.agent) throw new Error(at + 'agent is empty');
      if (!started) throw new Error(at + 'started must look like 2026-12-23 07:15');
      if (!['done', 'failed'].includes(row.status)) throw new Error(at + 'status must be done or failed');
      if (!Number.isInteger(every) || every < 0) throw new Error(at + 'every_minutes must be a whole number');
      runs.push({ agent: row.agent, started, status: row.status, every, note: row.note });
    });
    if (!runs.length) throw new Error('the log has no runs');
    return runs;
  }

  function summarize(runs, now) {
    const byAgent = new Map();
    for (const r of runs) {
      if (r.started > now) continue;
      if (!byAgent.has(r.agent)) byAgent.set(r.agent, []);
      byAgent.get(r.agent).push(r);
    }
    const order = { failed: 0, late: 1, ok: 2 };
    return [...byAgent].map(([agent, list]) => {
      list.sort((a, b) => a.started - b.started);
      const last = list[list.length - 1];
      const gap = (now - last.started) / 60000;
      const late = last.every > 0 && gap > last.every * LATE_AFTER;
      const state = late ? 'late' : last.status === 'failed' ? 'failed' : 'ok';
      const done = list.filter(r => r.status === 'done').length;
      return { agent, state, last, runs: list, done, rate: Math.round(done / list.length * 100) };
    }).sort((a, b) => order[a.state] - order[b.state] || a.agent.localeCompare(b.agent));
  }

  const api = { parseLog, summarize, parseTime };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Board = api;
})(typeof window === 'undefined' ? globalThis : window);
