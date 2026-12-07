// Demo backend for the public (Vercel) page: plays pretend tasks with sample output.
// Emits the same events as server.js (limits / status / output), so ui.js handles both the same way.
// Never calls Claude or any API.
window.Demo = {
  start(agents, emit) {
    const MAX_PARALLEL = 3;
    const running = new Map(); // agent id -> pending timers
    const SAMPLES = {
      Strategist: ['Outline next quarter goals', 'Draft: 3 goals, 1 owner each, weekly review every Friday.'],
      Builder:    ['Map the client onboarding automation', 'Draft: trigger -> tag -> welcome email -> task for the team.'],
      Designer:   ['Sketch a new landing page', 'Draft: bold hero, RGB accent colors, one clear call to action.'],
      Researcher: ['Find 5 competitors and their offers', 'Draft: 5 competitors listed with price, offer and one weakness each.'],
      Marketer:   ['Write 3 ad hooks', 'Draft: 3 hooks, each under 12 words, plus one email subject line.'],
      Coder:      ['Build a contact form', 'Draft: index.html with a form, validation and a thank-you message.'],
    };

    emit({ type: 'limits', maxParallel: MAX_PARALLEL });

    function run(a, task) {
      const [, draft] = SAMPLES[a.role] || ['', 'Draft ready.'];
      const steps = [
        `\n$ ${task}\n`, '> Read\n', `[demo] ${a.name} (${a.role}) is working on: "${task}"\n`,
        '> Write\n', `${draft}\n`, '[demo] Done. In the real office this runs Claude Code on the owner\'s PC.\n',
      ];
      emit({ type: 'status', id: a.id, status: 'working' });
      let at = 0;
      const timers = steps.map(text => setTimeout(() => emit({ type: 'output', id: a.id, text }), (at += 600 + Math.random() * 700)));
      timers.push(setTimeout(() => {
        running.delete(a.id);
        emit({ type: 'status', id: a.id, status: 'done' });
        setTimeout(() => !running.has(a.id) && emit({ type: 'status', id: a.id, status: 'idle' }), 6000); // back to strolling
      }, at + 900));
      running.set(a.id, timers);
    }

    // keep the office lively: start a pretend task every few seconds
    setInterval(() => {
      const free = agents.filter(a => !running.has(a.id));
      if (running.size >= 2 || !free.length) return;
      const a = free[Math.floor(Math.random() * free.length)];
      run(a, (SAMPLES[a.role] || ['Pretend task'])[0]);
    }, 7000);

    return {
      async send(id, task) {
        const a = agents.find(a => a.id === id);
        if (running.has(id)) return { ok: false, error: `${a.name} is already working` };
        if (running.size >= MAX_PARALLEL) return { ok: false, error: `${MAX_PARALLEL} agents are already working. Wait for one to finish.` };
        run(a, task);
        return { ok: true };
      },
      stop(id) {
        (running.get(id) || []).forEach(clearTimeout);
        running.delete(id);
        emit({ type: 'output', id, text: '\n[stopped]\n' });
        emit({ type: 'status', id, status: 'idle' });
      },
    };
  },
};
