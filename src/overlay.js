'use strict';
// Overlay: kucing mengikuti kursor global di seluruh layar.
// Posisi kursor dikirim proses utama; di browser biasa (tanpa Electron)
// jatuh ke mousemove supaya halaman ini tetap bisa dites.
const catEl = document.getElementById('cat');
const flipEl = document.getElementById('flip');
const spriteEl = document.getElementById('sprite');
const fxEl = document.getElementById('fx');
const shadowEl = document.getElementById('shadow');

const S = {
  on: true,
  skin: 0,
  size: 112,
  originX: 0,
  originY: 0,
  cursorX: window.innerWidth / 2,
  cursorY: window.innerHeight / 2,
  prevCursorX: window.innerWidth / 2,
  prevCursorY: window.innerHeight / 2,
  catX: window.innerWidth / 2 - 90,
  catY: window.innerHeight / 2,
  vx: 0,
  vy: 0,
  facing: 1,
  flipScale: 1,
  speedNorm: 0,
  walkPhase: 0,
  breathTime: 0,
  blinkTimer: 2.5,
  isBlinking: false,
  idleTime: 0,
  shakeEnergy: 0,
  pose: 'move',
  poseTimer: 0,
  renderedKey: '',
};

function renderCat() {
  const key = S.skin + '-' + S.pose;
  if (key === S.renderedKey) return;
  S.renderedKey = key;
  spriteEl.innerHTML = getCatSVG(SKINS[S.skin], S.pose, false);
  if (fxEl) fxEl.innerHTML = effectHTML(S.skin);
}

function setPose(pose, seconds) {
  S.pose = pose;
  S.poseTimer = seconds || 0;
  renderCat();
}

// Animasi rig kaki/ekor/kepala/kedip, diadaptasi dari cat_cursor_1.html.
function updateRig(dt) {
  const legBL = document.getElementById('rig-leg-bl');
  const legBR = document.getElementById('rig-leg-br');
  const legFL = document.getElementById('rig-leg-fl');
  const legFR = document.getElementById('rig-leg-fr');
  const bodyG = document.getElementById('rig-body-group');
  const headG = document.getElementById('rig-head-group');
  const earsG = document.getElementById('rig-ears');
  const tailF = document.getElementById('rig-tail-fill');
  const tailG = document.getElementById('rig-tail-group');
  const eyesG = document.getElementById('rig-eyes');
  if (!legBL || !legBR || !legFL || !legFR || !bodyG || !headG) return;

  const s = S.speedNorm;
  const runMix = Math.max(0, Math.min(1, (s - 0.55) / 0.45));
  S.walkPhase += dt * (5.5 + s * 6.5) * (s > 0.05 ? 1 : 0.2);
  S.breathTime += dt;
  const p = S.walkPhase;
  const amp = 20 * Math.min(1, s * 1.4) * (1 - runMix) + 32 * runMix;

  legBL.setAttribute('transform', 'translate(32, 56) rotate(' + (Math.sin(p) * amp).toFixed(1) + ')');
  legFL.setAttribute('transform', 'translate(52, 56) rotate(' + (Math.sin(p - 1.55) * amp).toFixed(1) + ')');
  legBR.setAttribute('transform', 'translate(39, 57) rotate(' + (Math.sin(p - Math.PI) * amp).toFixed(1) + ')');
  let aFR = Math.sin(p - Math.PI - 1.55) * amp;
  if (S.pose === 'leftClick') aFR = -42 + Math.sin(S.breathTime * 22) * 14;
  else if (S.pose === 'rightClick') aFR = -34 + Math.sin(S.breathTime * 14) * 8;
  legFR.setAttribute('transform', 'translate(58, 57) rotate(' + aFR.toFixed(1) + ')');

  const bob = -Math.abs(Math.sin(p)) * 2.4 * Math.min(1, s * 1.5) + Math.sin(S.breathTime * 2.8) * 1.1;
  const pitch = runMix * 5 * Math.sin(p * 2);
  bodyG.setAttribute('transform', 'translate(0, ' + bob.toFixed(2) + ') rotate(' + pitch.toFixed(1) + ' 48 56)');

  const headBob = Math.sin(p - 0.6) * 1.4 * s;
  headG.setAttribute('transform', 'translate(0, ' + headBob.toFixed(2) + ')');
  if (earsG) {
    earsG.setAttribute('transform', 'rotate(' + (Math.sin(S.breathTime * 1.8) * 1.5).toFixed(1) + ' 54 30)');
  }
  if (tailF) {
    const w1 = Math.sin(p * 0.8 + S.breathTime * 2) * (6 + s * 6);
    const w2 = Math.cos(p * 0.8 + S.breathTime * 2) * (8 + s * 8);
    tailF.setAttribute('d',
      'M27 56 C' + (15 + w1 * 0.4).toFixed(1) + ' ' + (48 - runMix * 4).toFixed(1) +
      ' ' + (11 + w2 * 0.5).toFixed(1) + ' ' + (33 + runMix * 8).toFixed(1) +
      ' ' + (17 + w2 * 0.7).toFixed(1) + ' ' + (21 + runMix * 12).toFixed(1));
  }
  if (tailG) {
    tailG.setAttribute('transform', 'rotate(' + (Math.sin(p * 0.9 + S.breathTime * 3) * (6 + s * 10)).toFixed(1) + ' 26 56)');
  }
  S.blinkTimer -= dt;
  if (S.blinkTimer <= 0) {
    S.isBlinking = !S.isBlinking;
    S.blinkTimer = S.isBlinking ? 0.12 : 2.2 + Math.random() * 2.6;
  }
  if (eyesG) eyesG.style.transform = S.isBlinking ? 'scaleY(0.12)' : 'scaleY(1)';
}

function onCursorPoint(gx, gy) {
  const x = gx - S.originX;
  const y = gy - S.originY;
  const dx = x - S.prevCursorX;
  const dy = y - S.prevCursorY;
  const moved = Math.hypot(dx, dy);
  if (moved > 2) {
    if (S.pose === 'rest') { setPose('volume', 0.55); spawnBurst('wake'); } // bangun: meow + sparkle
    S.idleTime = 0;
    // Goyangan kursor bolak-balik cepat = kucing pusing.
    const prevDx = S.cursorX - S.prevCursorX;
    const prevDy = S.cursorY - S.prevCursorY;
    if (moved > 26 && dx * prevDx + dy * prevDy < 0) S.shakeEnergy += moved * 0.55;
  }
  S.prevCursorX = S.cursorX;
  S.prevCursorY = S.cursorY;
  S.cursorX = x;
  S.cursorY = y;
}

let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;

  if (S.on) {
    S.idleTime += dt;
    S.shakeEnergy = Math.max(0, S.shakeEnergy - dt * 130);

    if (S.poseTimer > 0) {
      S.poseTimer -= dt;
      if (S.poseTimer <= 0) setPose('move', 0);
    } else if (S.shakeEnergy > 120) {
      setPose('shakeHard', 0.8);
      spawnBurst('shake');
      S.shakeEnergy = 0;
    } else if (S.idleTime > 12 && S.pose !== 'rest') {
      setPose('rest', 0);
    }

    const dx = S.cursorX - S.catX;
    const dy = S.cursorY - S.catY;
    const dist = Math.hypot(dx, dy);
    const stopAt = S.size * 0.52; // berhenti di samping kursor, tidak menutupi titik klik
    if (S.pose !== 'rest' && dist > stopAt) {
      const desired = Math.min(360, (dist - stopAt) * 3.4);
      const k = Math.min(1, dt * 8);
      S.vx += ((dx / dist) * desired - S.vx) * k;
      S.vy += ((dy / dist) * desired - S.vy) * k;
    } else {
      S.vx *= 0.82;
      S.vy *= 0.82;
    }
    S.catX += S.vx * dt;
    S.catY += S.vy * dt;
    const half = S.size * 0.62;
    S.catX = Math.max(half, Math.min(window.innerWidth - half, S.catX));
    S.catY = Math.max(half, Math.min(window.innerHeight - half, S.catY));

    const speed = Math.hypot(S.vx, S.vy);
    S.speedNorm = Math.min(1, speed / 240);
    if (Math.abs(S.vx) > 12) S.facing = S.vx > 0 ? 1 : -1;
    S.flipScale += (S.facing - S.flipScale) * Math.min(1, dt * 14);
    if (Math.abs(S.flipScale) < 0.22) S.flipScale = 0.22 * S.facing;

    const boxHalf = S.size * 0.7;
    catEl.style.transform = 'translate(' + (S.catX - boxHalf).toFixed(1) + 'px,' + (S.catY - boxHalf).toFixed(1) + 'px)';
    flipEl.style.transform = 'scaleX(' + S.flipScale.toFixed(3) + ')';
    shadowEl.style.opacity = S.pose === 'rest' ? '0.9' : String(1 - S.speedNorm * 0.3);

    const bubble = document.getElementById('rig-meow-bubble');
    if (bubble) bubble.setAttribute('transform', 'translate(50, 14) scale(' + S.facing + ', 1)');

    if (S.pose === 'move' || S.pose === 'leftClick' || S.pose === 'rightClick') updateRig(dt);
  }
  requestAnimationFrame(loop);
}



// Efek ledakan kecil pas aksi: love, bintang, nada, pusing. Klik beruntun naik level.
const BURSTS = {
  left:   { glyphs: ['♥', '♥', '♥', '✦'], color: '#f43f7f' },
  right:  { glyphs: ['✦', '★', '✦', '✦'], color: '#e8a13d' },
  middle: { glyphs: ['♪', '♫', '♪'], color: '#7c5cbf' },
  scroll: { glyphs: ['♪', '○', '♪', '○'], color: '#4a90d9' },
  shake:  { glyphs: ['✦', '✦', '✦'], color: '#e2483d' },
  wake:   { glyphs: ['✦', '☀', '✦'], color: '#f59e0b' },
};
let burstCombo = 0, burstLastAt = 0;
function spawnBurst(kind) {
  const b = BURSTS[kind]; if (!b || !fxEl) return;
  const now = performance.now();
  burstCombo = (now - burstLastAt < 900) ? Math.min(burstCombo + 1, 4) : 0;
  burstLastAt = now;
  const n = b.glyphs.length + burstCombo;
  for (let i = 0; i < n; i++) {
    const el = document.createElement('span');
    el.className = 'burst';
    el.textContent = b.glyphs[i % b.glyphs.length];
    el.style.color = b.color;
    el.style.left = (38 + Math.random() * 30) + '%';
    el.style.top = (18 + Math.random() * 22) + '%';
    el.style.fontSize = (13 + Math.random() * 9 + burstCombo * 3) + 'px';
    el.style.setProperty('--dx', (Math.random() * 56 - 28) + 'px');
    el.style.animationDelay = (i * 0.05) + 's';
    fxEl.appendChild(el);
    setTimeout(() => el.remove(), 1150 + i * 50);
  }
}

function onMouseAction(action) {
  if (!S.on) return;
  S.idleTime = 0;
  if (action === 'left') setPose('leftClick', 0.65);
  else if (action === 'right') setPose('rightClick', 0.7);
  else if (action === 'middle') setPose('middleClick', 0.7);
  else if (action === 'scroll') setPose('scroll', 0.75);
  spawnBurst(action);
}

function applyConfig(cfg) {
  if (!cfg) return;
  if (typeof cfg.on === 'boolean') S.on = cfg.on;
  if (Number.isInteger(cfg.skin)) S.skin = cfg.skin;
  if (Number.isFinite(cfg.size)) {
    S.size = cfg.size;
    catEl.style.width = Math.round(cfg.size * 1.4) + 'px';
    catEl.style.height = Math.round(cfg.size * 1.4) + 'px';
  }
  if (Number.isFinite(cfg.originX)) S.originX = cfg.originX;
  if (Number.isFinite(cfg.originY)) S.originY = cfg.originY;
  renderCat();
}

if (window.catAPI) {
  window.catAPI.onCursor((p) => onCursorPoint(p.x, p.y));
  window.catAPI.onConfig(applyConfig);
  window.catAPI.onMouseAction(onMouseAction);
} else {
  window.addEventListener('mousemove', (e) => onCursorPoint(e.clientX, e.clientY));
  window.addEventListener('mousedown', (e) => onMouseAction(e.button === 2 ? 'right' : e.button === 1 ? 'middle' : 'left'));
  window.addEventListener('wheel', () => onMouseAction('scroll'), { passive: true });
  window.addEventListener('contextmenu', (e) => e.preventDefault());
}

renderCat();
requestAnimationFrame(loop);

// Untuk tes otomatis (tidak dipakai aplikasi).
window.__overlayState = S;
window.__overlayCursor = onCursorPoint;
window.__overlayConfig = applyConfig;
window.__overlayMouse = onMouseAction;
