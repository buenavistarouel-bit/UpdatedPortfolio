// Office floor: each agent sits at their own PC desk.
// Idle = leaning back, dim screen. Working = typing, lit scrolling screen. Done/error = bubble.
// Characters are drawn in code (Craftpix "Chibi Boy" style) until the real sprites are added.
(function () {
  const canvas = document.getElementById('office');
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const WALL_H = 80;

  // seat = where the character sits; the desk is drawn just in front (below) of it
  const SEATS = [
    { x: 110, y: 230 }, { x: 280, y: 230 }, { x: 450, y: 230 }, { x: 620, y: 230 },
    { x: 195, y: 450 }, { x: 365, y: 450 }, { x: 535, y: 450 },
  ];
  // Walkable lanes: an aisle above each desk row, one below, and a corridor to the break corner.
  // Every waypoint says which aisle it sits on, or that it is in the open break corner (east).
  const AISLE_TOP = 140, AISLE_MID = 340, CORRIDOR_X = 725;
  const SPOTS = [
    { x: 85, y: AISLE_TOP, aisle: AISLE_TOP },      // window
    { x: 215, y: AISLE_TOP, aisle: AISLE_TOP },     // window
    { x: 755, y: 140, east: true },                 // whiteboard
    { x: 825, y: 255, east: true },                 // bookshelf
    { x: 880, y: 200, east: true },                 // water cooler
    { x: 830, y: 470, east: true },                 // couch
    { x: 890, y: 470, east: true },                 // couch
  ];
  const SPEED = 80; // px per second
  const rand = (a, b) => a + Math.random() * (b - a);

  function route(a, b) {
    const on = (x, aisle) => ({ x, y: aisle, aisle });
    if (a.east && b.east) return [b];
    if (a.east) return [on(CORRIDOR_X, b.aisle), on(b.x, b.aisle), b];
    if (b.east) return [on(a.x, a.aisle), on(CORRIDOR_X, a.aisle), b];
    if (a.aisle === b.aisle) return [on(a.x, a.aisle), on(b.x, b.aisle), b];
    return [on(a.x, a.aisle), on(CORRIDOR_X, a.aisle), on(CORRIDOR_X, b.aisle), on(b.x, b.aisle), b];
  }

  // Send a character to a place. Mid-walk, finish the current leg first so the route stays on the lanes.
  function goTo(c, dest) {
    const from = c.path.length ? c.path[0] : c.at;
    c.path = (c.path.length ? [c.path[0]] : []).concat(route(from, dest));
    c.dest = dest;
    c.seated = false;
  }

  function update(dt) {
    for (const c of chars) {
      if (c.path.length) {
        const p = c.path[0], dx = p.x - c.x, dy = p.y - c.y, dist = Math.hypot(dx, dy), step = SPEED * dt;
        if (Math.abs(dx) > 1) c.facing = dx > 0 ? 1 : -1;
        if (dist <= step) {
          c.x = p.x; c.y = p.y; c.path.shift();
          if (!c.path.length) { c.at = c.dest; c.seated = c.dest === c.seat; c.wait = c.seated ? rand(6, 14) : rand(3, 6); }
        } else { c.x += (dx / dist) * step; c.y += (dy / dist) * step; }
        c.walkT += dt;
        continue;
      }
      c.walkT = 0;
      if (c.status !== 'idle') { if (!c.seated) goTo(c, c.seat); continue; }
      c.wait -= dt;
      if (c.wait <= 0) { // idle: wander to a random spot, or back to the desk for a while
        const options = (c.seated ? SPOTS : SPOTS.concat(c.seat, c.seat)).filter(s => s !== c.at);
        goTo(c, options[Math.floor(Math.random() * options.length)]);
      }
    }
  }

  const HAIR = ['#5a3826', '#1d1a1f', '#3b2a24', '#1b1b22', '#6b4226', '#2b2320', '#3a2a20'];
  const SKIN = '#fde3cf', SKIN_LINE = '#d9a582', OUTLINE = '#4a2f25';

  const chars = [];
  let selectedId = null;
  let onSelect = () => {};

  // ---------- helpers ----------
  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const ch = s => Math.max(0, Math.min(255, ((n >> s) & 255) + amt));
    return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
  }
  function roundRect(x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function box(x, y, w, h, fill, r = 0) { ctx.fillStyle = fill; if (r) { roundRect(x, y, w, h, r); ctx.fill(); } else ctx.fillRect(x, y, w, h); }
  function ellipse(x, y, rx, ry, fill, stroke) {
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.2; ctx.stroke(); }
  }
  function plant(x, y, s = 1) {
    box(x - 10 * s, y - 4, 20 * s, 18 * s, '#a0613a', 3);
    ellipse(x, y - 12 * s, 16 * s, 14 * s, '#3e8f4f');
    ellipse(x - 7 * s, y - 20 * s, 9 * s, 8 * s, '#4fa862');
    ellipse(x + 8 * s, y - 18 * s, 8 * s, 7 * s, '#358044');
  }

  // ---------- room ----------
  function drawRoom() {
    box(0, 0, W, H, '#b9c3cf');                                   // carpet
    ctx.strokeStyle = 'rgba(0,0,0,0.05)'; ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, WALL_H); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = WALL_H; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    box(0, 0, W, WALL_H, '#e9e4da');                              // wall
    box(0, WALL_H - 10, W, 10, '#c9c1b2');                        // skirting
    // windows
    [40, 170].forEach(x => { box(x, 14, 90, 46, '#8a8f99', 3); box(x + 4, 18, 82, 38, '#9fd0ee'); box(x + 44, 18, 2, 38, '#8a8f99'); });
    // sign
    box(W / 2 - 130, 14, 260, 46, '#16181f', 6);
    ctx.font = 'bold 24px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    [['R', '#e6394a'], ['G', '#2a9d4b'], ['B', '#2f6fe0']].forEach(([l, col], i) => { ctx.fillStyle = col; ctx.fillText(l, W / 2 - 84 + i * 20, 38); });
    ctx.fillStyle = '#e8e8ee'; ctx.fillText('DIGITALS', W / 2 + 30, 38);
    // whiteboard with sticky notes
    box(690, 12, 130, 54, '#8a8f99', 3); box(694, 16, 122, 46, '#fbfbfb');
    [['#ffd166', 702], ['#ef476f', 726], ['#06d6a0', 750], ['#118ab2', 774]].forEach(([c, x]) => box(x, 22, 18, 16, c));
    ctx.strokeStyle = '#2f6fe0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(704, 52); ctx.lineTo(740, 46); ctx.lineTo(770, 54); ctx.lineTo(806, 44); ctx.stroke();
    // wall clock
    ellipse(880, 38, 20, 20, '#fff', '#555'); ctx.strokeStyle = '#333'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(880, 38); ctx.lineTo(880, 25); ctx.moveTo(880, 38); ctx.lineTo(890, 42); ctx.stroke();

    // break corner: rug, couch, water cooler, bookshelf, plants
    box(770, 400, 170, 160, '#9fc4b8', 8);
    box(785, 500, 140, 36, '#8a4b5c', 8); box(785, 492, 140, 14, '#6f3b4a', 6);
    box(900, 100, 34, 18, '#d7e8f5', 3); box(904, 70, 26, 34, '#7fb8e6', 8); box(898, 116, 38, 46, '#e6e6ea', 3);
    box(780, 100, 90, 120, '#7a5a3a', 3);
    ['#e6394a', '#2f6fe0', '#2a9d4b', '#f2a33a', '#c247c9', '#1fb5b5'].forEach((c, i) => {
      box(786 + i * 13, 108, 10, 30, c); box(786 + i * 13, 148, 10, 28, shade(c, -30)); box(786 + i * 13, 186, 10, 28, shade(c, 20));
    });
    plant(30, 570); plant(745, 570); plant(930, 380, 0.9); plant(745, 110, 0.9);
  }

  // ---------- one PC workstation with its agent ----------
  function drawStation(c, t) {
    const sx = c.desk.x, sy = c.desk.y, working = c.status === 'working';

    // chair back behind the agent
    box(sx - 21, sy - 50, 42, 44, '#2d3140', 10);
    box(sx - 17, sy - 46, 34, 36, shade(c.color, -60), 8);

    if (c.seated) drawChibi(c, t, sx, sy + 12, false);

    // desk
    box(sx - 58, sy - 6, 116, 34, '#a47b52', 4);
    box(sx - 58, sy + 24, 116, 14, '#7d5a3a', 3);
    box(sx - 52, sy + 38, 6, 14, '#6b4c31'); box(sx + 46, sy + 38, 6, 14, '#6b4c31');

    // monitor (beside the agent so the face stays visible)
    box(sx + 33, sy - 2, 18, 4, '#3a3d46', 2);
    box(sx + 39, sy - 10, 6, 10, '#3a3d46');
    box(sx + 20, sy - 42, 44, 34, '#1e2129', 4);
    box(sx + 23, sy - 39, 38, 28, working ? shade(c.color, -70) : '#1c2733');
    if (working) { // scrolling code lines
      ctx.save(); ctx.beginPath(); ctx.rect(sx + 23, sy - 39, 38, 28); ctx.clip();
      const off = (t * 14) % 6;
      for (let i = 0; i < 6; i++) {
        const w = 8 + ((i * 7 + Math.floor(t * 2.3)) % 4) * 6;
        box(sx + 26 + (i % 3) * 3, sy - 37 + i * 6 - off, w, 3, i % 2 ? c.color : '#d8f3ff');
      }
      ctx.restore();
    } else {
      box(sx + 27, sy - 35, 12, 2, '#2c3a4a'); box(sx + 27, sy - 31, 20, 2, '#2c3a4a'); // sleepy screen
    }
    box(sx + 23, sy - 39, 38, 4, 'rgba(255,255,255,0.08)');

    // keyboard, mouse, mug
    box(sx - 18, sy + 4, 36, 11, '#2b2e36', 2);
    for (let r = 0; r < 2; r++) for (let k = 0; k < 7; k++) box(sx - 15 + k * 4.6, sy + 6 + r * 4.4, 3.4, 3, '#4a4e5a');
    ellipse(sx + 28, sy + 10, 4, 5, '#2b2e36');
    box(sx - 46, sy + 2, 11, 12, c.color, 2); box(sx - 35, sy + 5, 3, 6, c.color); box(sx - 44, sy + 2, 7, 3, '#5a3a22');

    // hands on the keyboard - typing when working
    if (c.seated) {
      const tap = working ? Math.sin(t * 22) * 1.6 : 0;
      ellipse(sx - 8, sy + 5 + tap, 3.4, 3, SKIN, SKIN_LINE);
      ellipse(sx + 8, sy + 5 - tap, 3.4, 3, SKIN, SKIN_LINE);
    }

    // PC tower beside the desk
    box(sx + 60, sy + 4, 16, 44, '#2b2e36', 3);
    box(sx + 63, sy + 10, 10, 2, '#4a4e5a'); box(sx + 63, sy + 15, 10, 2, '#4a4e5a');
    ellipse(sx + 68, sy + 40, 2, 2, working ? '#39e26a' : '#4a4e5a');
  }

  // Chibi agent. Seated: upper body only (the desk hides the legs), glancing at the monitor.
  // Standing: legs, sneakers and arm swing while walking.
  // Boys wear a cap in the agent color; girls have long hair with a clip in the agent color.
  const JEANS = '#6f8fb8';
  function drawChibi(c, t, x, baseY, standing) {
    const girl = c.look === 'girl', working = c.status === 'working';
    const walking = standing && c.walkT > 0;
    const swing = walking ? Math.sin(c.walkT * 14) * 3 : 0;
    const bob = walking ? Math.abs(Math.sin(c.walkT * 14)) * 2
      : working ? Math.sin(t * 10) * 0.7 : Math.sin(t * 2 + c.desk.x) * 0.5;
    const y = baseY - bob, f = standing ? c.facing : 1;
    const hy = y - 48;

    if (standing) ellipse(x, baseY, 14, 5, 'rgba(0,0,0,0.22)');
    if (girl) box(x - 19, hy - 6, 38, 34, c.hair, 10); // long hair behind

    if (standing) { // legs + sneakers (+ denim skirt for girls)
      if (girl) { box(x - 6, y - 13 + swing, 4, 10, SKIN); box(x + 2, y - 13 - swing, 4, 10, SKIN); }
      else { box(x - 7, y - 15 + swing, 6, 12, JEANS); box(x + 1, y - 15 - swing, 6, 12, JEANS); box(x + 2, y - 10 - swing, 3, 2, '#9db4d3'); }
      [[-4, swing], [4, -swing]].forEach(([dx, s]) => { ellipse(x + dx, y - 3 + s, 4.5, 2.6, '#d8283a'); box(x + dx - 4, y - 2 + s, 8, 1.5, '#fff'); });
      if (girl) { ctx.fillStyle = JEANS; ctx.beginPath(); ctx.moveTo(x - 9, y - 18); ctx.lineTo(x + 9, y - 18); ctx.lineTo(x + 12, y - 10); ctx.lineTo(x - 12, y - 10); ctx.fill(); }
    }

    // jacket over a white tee + sleeves (swinging when walking)
    box(x - 11, y - 32, 22, standing ? 17 : 20, c.color, 5);
    box(x - 4, y - 31, 8, standing ? 15 : 18, '#fff');
    box(x - 2, y - 26, 4, 2, c.color);
    if (standing) box(x - 11, y - 18, 22, 3, shade(c.color, -40));
    box(x - 15, y - 30 - swing / 2, 6, standing ? 12 : 16, c.color, 3); box(x + 9, y - 30 + swing / 2, 6, standing ? 12 : 16, c.color, 3);
    if (standing) { ellipse(x - 12, y - 17 - swing / 2, 2.6, 2.6, SKIN); ellipse(x + 12, y - 17 + swing / 2, 2.6, 2.6, SKIN); }

    // head
    ellipse(x - 17, hy + 2, 3, 4, SKIN, SKIN_LINE); ellipse(x + 17, hy + 2, 3, 4, SKIN, SKIN_LINE);
    ellipse(x, hy, 17, 16, SKIN, SKIN_LINE);

    // hair: top + side-swept bangs
    ctx.fillStyle = c.hair;
    ctx.beginPath(); ctx.ellipse(x, hy - 4, 18, 13, 0, Math.PI, 0); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 18, hy - 4);
    for (let i = 0; i <= 6; i++) ctx.lineTo(x - 18 + i * 6 + f * 2, hy - 5 + (i % 2 ? 6 : 1));
    ctx.lineTo(x + 18, hy - 4); ctx.fill();
    if (girl) {
      box(x - 19, hy - 6, 6, 26, c.hair, 3); box(x + 13, hy - 6, 6, 26, c.hair, 3);
      ellipse(x - 11 * f, hy - 9, 3.5, 3.5, c.color, '#fff');
    } else {
      ctx.fillStyle = c.color; ctx.beginPath(); ctx.ellipse(x, hy - 9, 18, 12, 0, Math.PI, 0); ctx.fill();
      ellipse(x, hy - 15, 4, 4, '#fff');
      ellipse(x + f * 4, hy - 8, 20, 4, shade(c.color, -50));
    }

    // eyes (blink now and then), blush, cat mouth
    const blink = (t + c.desk.x / 97) % 4 < 0.12;
    const ex = f * 1.5;
    [-6.5, 6.5].forEach(dx => {
      if (blink) { ctx.strokeStyle = OUTLINE; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + dx + ex - 3.5, hy + 5); ctx.lineTo(x + dx + ex + 3.5, hy + 5); ctx.stroke(); return; }
      ellipse(x + dx + ex, hy + 5, 4, 5, '#fff', OUTLINE);
      ellipse(x + dx + ex + 0.6, hy + 5.6, 3, 4, '#2f62c4');
      ellipse(x + dx + ex + 0.6, hy + 6.2, 1.6, 2, '#16264d');
      ellipse(x + dx + ex - 1, hy + 3.6, 1.2, 1.2, '#fff');
    });
    if (girl && !blink) {
      ctx.strokeStyle = OUTLINE; ctx.lineWidth = 1.5;
      [-6.5, 6.5].forEach(dx => { ctx.beginPath(); ctx.moveTo(x + dx + ex + 3 * Math.sign(dx), hy + 1); ctx.lineTo(x + dx + ex + 5.5 * Math.sign(dx), hy - 1); ctx.stroke(); });
    }
    ctx.globalAlpha = 0.55; ellipse(x - 11 + ex, hy + 10, 3, 1.8, '#f59a9a'); ellipse(x + 11 + ex, hy + 10, 3, 1.8, '#f59a9a'); ctx.globalAlpha = 1;
    ctx.strokeStyle = OUTLINE; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(x - 1.5 + ex, hy + 11, 1.5, 0, Math.PI); ctx.arc(x + 1.5 + ex, hy + 11, 1.5, 0, Math.PI); ctx.stroke();
  }

  function drawLabel(c, t) {
    const x = c.x, y = c.y - 76;
    ctx.font = 'bold 11px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const w = ctx.measureText(c.name).width + 10;
    box(x - w / 2, y - 8, w, 16, 'rgba(20,22,28,0.85)', 4);
    if (c.id === selectedId) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; roundRect(x - w / 2 - 1, y - 9, w + 2, 18, 5); ctx.stroke(); }
    box(x - w / 2, y + 6, w, 2, c.color);
    ctx.fillStyle = '#fff'; ctx.fillText(c.name, x, y);

    if (c.status === 'idle') return;
    const bx = x - 52, by = c.y - 62; // bubble on the left, away from the monitor
    box(bx, by - 10, 28, 20, '#fff', 6);
    if (c.status === 'working') {
      for (let i = 0; i < 3; i++) if (Math.floor(t * 3) % 4 > i) box(bx + 6 + i * 6, by - 1, 4, 4, '#2f6fe0');
    } else if (c.status === 'done') {
      ctx.strokeStyle = '#2a9d4b'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(bx + 8, by); ctx.lineTo(bx + 12, by + 4); ctx.lineTo(bx + 20, by - 5); ctx.stroke();
    } else if (c.status === 'error') {
      box(bx + 12, by - 7, 4, 9, '#e6394a'); box(bx + 12, by + 4, 4, 3, '#e6394a');
    }
  }

  let last = performance.now();
  function frame(now) {
    const t = now / 1000;
    update(Math.min((now - last) / 1000, 0.05)); last = now;
    drawRoom();
    // depth sort: workstations (with seated agents) and walking agents by how low they stand
    const items = chars.map(c => ({ y: c.desk.y + 40, fn: () => drawStation(c, t) }))
      .concat(chars.filter(c => !c.seated).map(c => ({ y: c.y, fn: () => drawChibi(c, t, c.x, c.y, true) })));
    items.sort((a, b) => a.y - b.y).forEach(i => i.fn());
    chars.forEach(c => drawLabel(c, t));
    requestAnimationFrame(frame);
  }

  canvas.addEventListener('click', e => {
    const r = canvas.getBoundingClientRect();
    const mx = (e.clientX - r.left) * (W / r.width), my = (e.clientY - r.top) * (H / r.height);
    const hit = chars.find(c => Math.abs(mx - c.x) < 24 && my > c.y - 84 && my < c.y + 6)
      || chars.find(c => Math.abs(mx - c.desk.x) < 60 && my > c.desk.y - 50 && my < c.desk.y + 40); // or click their desk
    if (hit) select(hit.id);
  });

  function select(id) { selectedId = id; onSelect(id); }

  window.Office = {
    init(agents) {
      agents.forEach((a, i) => {
        const desk = SEATS[i];
        const seat = { x: desk.x, y: desk.y + 12, aisle: desk.y < 300 ? AISLE_TOP : AISLE_MID };
        chars.push({ ...a, desk, seat, at: seat, x: seat.x, y: seat.y, seated: true, path: [], walkT: 0,
          facing: 1, wait: rand(2, 10), hair: HAIR[i % HAIR.length], status: 'idle' });
      });
      requestAnimationFrame(frame);
    },
    setStatus(id, status) {
      const c = chars.find(c => c.id === id);
      if (!c) return;
      c.status = status;
      // a task interrupts any idle stroll: head straight back to the desk
      if (status !== 'idle' && !c.seated && c.dest !== c.seat) goTo(c, c.seat);
    },
    seatedCount: () => chars.filter(c => c.seated).length,
    walkingCount: () => chars.filter(c => c.path.length).length,
    step: seconds => { for (let i = 0; i < seconds * 20; i++) update(0.05); }, // for tests: advance time without waiting for frames
    select,
    onSelect(fn) { onSelect = fn; },
  };
})();
