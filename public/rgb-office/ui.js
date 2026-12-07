// Side panel: agent list, task box and live output for the selected agent.
(async function () {
  const agents = await (await fetch('agents.json')).json();
  const $ = id => document.getElementById(id);
  const list = $('agent-list');
  const logs = Object.fromEntries(agents.map(a => [a.id, '']));
  let selected = null;

  list.innerHTML = agents.map(a => `
    <li data-id="${a.id}">
      <span class="dot" style="background:${a.color}"></span>
      <span class="who">${a.name}<small>${a.role} · <span id="tok-${a.id}">0</span> tokens</small></span>
      <span class="status" id="status-${a.id}">idle</span>
    </li>`).join('');

  list.addEventListener('click', e => {
    const li = e.target.closest('li');
    if (li) Office.select(li.dataset.id);
  });

  function showLog() {
    const log = $('task-log');
    log.textContent = logs[selected];   // textContent: agent output is never treated as HTML
    log.scrollTop = log.scrollHeight;
  }

  Office.onSelect(id => {
    selected = id;
    const a = agents.find(a => a.id === id);
    list.querySelectorAll('li').forEach(li => li.classList.toggle('selected', li.dataset.id === id));
    $('task-panel').hidden = false;
    $('task-title').textContent = `${a.name} - ${a.role}`;
    showLog();
  });

  // Demo mode: anywhere but this PC (e.g. Vercel), or with ?demo. Real agents only run locally.
  const DEMO = !['localhost', '127.0.0.1'].includes(location.hostname) || new URLSearchParams(location.search).has('demo');

  const post = (id, action, body = {}) => fetch(`/api/agents/${id}/${action}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
  const live = {
    async send(id, task) { const r = await post(id, 'task', { task }); return r.ok ? { ok: true } : { ok: false, error: (await r.json()).error }; },
    stop: id => post(id, 'stop'),
  };

  Office.init(agents);   // before events, so status updates find the characters

  $('send-btn').addEventListener('click', async () => {
    const task = $('task-input').value.trim();
    if (!selected || !task) return;
    const res = await backend.send(selected, task);
    if (res.ok) $('task-input').value = '';
    else { logs[selected] += `\n[${res.error}]\n`; showLog(); }
  });
  $('stop-btn').addEventListener('click', () => selected && backend.stop(selected));
  // Office-wide view: who is busy and tokens used this session.
  const statuses = {}, totals = {};
  let maxParallel = '?';
  const fmt = n => (n >= 1000 ? (n / 1000).toFixed(1) + 'k' : String(n));
  function renderSummary() {
    const working = Object.values(statuses).filter(s => s === 'working').length;
    const used = Object.values(totals).reduce((a, b) => a + b, 0);
    $('summary').textContent = DEMO
      ? `Demo mode · Working ${working}/${maxParallel} · simulated agents, no AI calls`
      : `Working ${working}/${maxParallel} · ${fmt(used)} tokens this session`;
  }

  // One handler for both backends: server events (live) and demo events.
  function handleEvent(ev) {
    if (ev.type === 'limits') maxParallel = ev.maxParallel;
    if (ev.type === 'usage') {
      totals[ev.id] = ev.totalTokens;
      $(`tok-${ev.id}`).textContent = fmt(ev.totalTokens);
    }
    if (ev.type === 'status') {
      statuses[ev.id] = ev.status;
      Office.setStatus(ev.id, ev.status);
      const badge = $(`status-${ev.id}`);
      badge.textContent = ev.status;
      badge.className = `status ${ev.status}`;
    }
    if (ev.type === 'output') {
      logs[ev.id] += ev.text;
      if (ev.id === selected) showLog();
    }
    renderSummary();
  }
  const backend = DEMO ? Demo.start(agents, handleEvent) : live;
  if (!DEMO) new EventSource('/api/events').onmessage = e => handleEvent(JSON.parse(e.data));
  renderSummary();

  document.body.dataset.agents = agents.length;
  document.body.dataset.looks = agents.map(a => a.look).join(',');
})();
