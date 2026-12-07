// main.js — The Clockmaker's Attic: click to walk, click a hotspot to use it.
// Mira must wind the Great Clock before midnight: oil the drawer, find the
// brass key, wind the clock. Barnaby the cat remembers every step.
import { drawScene } from './scene.js';
import { makeMira, stepMira, drawMira, drawCat } from './character.js';
import { makeDialogue, say, dialogueVisible, catLine, MIRA_LINES } from './dialogue.js';
import { makeState, HOTSPOTS, hotspotAt, inventoryOf } from './puzzles.js';

const params = new URLSearchParams(location.search);
const SHOT = params.get('shot');
const SEED = Number(params.get('seed') || 1);

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const els = {
  dialogue: document.getElementById('dialogue'),
  dialogueText: document.getElementById('dialogue-text'),
  inventory: document.getElementById('inventory'),
  tooltip: document.getElementById('tooltip'),
  titleEl: document.getElementById('title-screen'),
  endEl: document.getElementById('end-screen'),
  endStats: document.getElementById('end-stats'),
  clockFace: document.getElementById('clock-face'),
};

const state = makeState();
const mira = makeMira(640, 560);
const dialogue = makeDialogue();
let hovered = null;
let selected = null;
let pendingAction = null;
let won = false;
let winAt = 0;

function fmtTime(ms) {
  const s = Math.floor(ms / 1000);
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function canvasPos(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - rect.left) / rect.width) * 1280,
    y: ((e.clientY - rect.top) / rect.height) * 720,
  };
}

function walkTo(x, action) {
  mira.targetX = Math.max(100, Math.min(1200, x));
  pendingAction = action || null;
}

function actOn(hotspot) {
  state.clicks++;
  if (hotspot.id === 'oil') {
    if (!state.oilTaken) {
      state.oilTaken = true;
      state.progress = 1;
      say(dialogue, MIRA_LINES.oilTaken);
      renderInventory();
    }
    return;
  }
  if (hotspot.id === 'drawer') {
    if (!state.drawerOpen) {
      if (!state.oilTaken) {
        say(dialogue, state.drawerOiled ? MIRA_LINES.drawerStuck : MIRA_LINES.needOilFirst);
        return;
      }
      state.drawerOiled = true;
      state.drawerOpen = true;
      state.progress = 2;
      say(dialogue, MIRA_LINES.drawerOiled);
    } else if (!state.keyTaken) {
      state.keyTaken = true;
      state.progress = 3;
      say(dialogue, MIRA_LINES.keyFound);
      renderInventory();
    }
    return;
  }
  if (hotspot.id === 'clock') {
    if (state.wound) return;
    if (!state.keyTaken) {
      say(dialogue, MIRA_LINES.clockLocked);
      return;
    }
    state.wound = true;
    state.progress = 4;
    say(dialogue, MIRA_LINES.clockWound, 8);
    won = true;
    winAt = performance.now() + 1800;
    return;
  }
  if (hotspot.id === 'cat') {
    say(dialogue, catLine(state.progress, dialogue.catTalked++));
    return;
  }
  if (hotspot.id === 'window') {
    say(dialogue, MIRA_LINES.window);
  }
}

canvas.addEventListener('click', (e) => {
  if (state.mode === 'title' || won) return;
  const p = canvasPos(e);
  const h = hotspotAt(p.x, p.y);
  if (h) {
    walkTo(h.walkTo.x, () => actOn(h));
  } else {
    walkTo(p.x, null);
  }
});

canvas.addEventListener('mousemove', (e) => {
  const p = canvasPos(e);
  const h = hotspotAt(p.x, p.y);
  hovered = h;
  canvas.style.cursor = h ? 'pointer' : 'default';
  if (h) {
    els.tooltip.textContent = h.label;
    els.tooltip.style.left = `${e.clientX - canvas.getBoundingClientRect().left + 14}px`;
    els.tooltip.style.top = `${e.clientY - canvas.getBoundingClientRect().top - 8}px`;
    els.tooltip.classList.remove('hidden');
  } else {
    els.tooltip.classList.add('hidden');
  }
});
canvas.addEventListener('mouseleave', () => {
  hovered = null;
  els.tooltip.classList.add('hidden');
});

document.getElementById('start-btn').addEventListener('click', () => {
  state.mode = 'playing';
  els.titleEl.classList.add('hidden');
  say(dialogue, 'Mira: "Eleven forty-seven. Thirteen minutes to midnight — and the Great Clock is asleep."', 7);
});
document.getElementById('again-btn').addEventListener('click', () => {
  location.search = '';
});

function renderInventory() {
  const items = inventoryOf(state);
  els.inventory.innerHTML = items.length === 0
    ? '<div class="inv-empty">Your pockets are empty — look around the attic.</div>'
    : items.map((it) => `<button class="inv-slot${selected === it.id ? ' selected' : ''}" data-id="${it.id}">
        <span class="inv-icon">${it.id === 'oil' ? '🛢' : '🗝'}</span>
        <span class="inv-name">${it.name}</span>
      </button>`).join('');
  for (const btn of els.inventory.querySelectorAll('.inv-slot')) {
    btn.addEventListener('click', () => {
      selected = selected === btn.dataset.id ? null : btn.dataset.id;
      renderInventory();
    });
  }
}

function drawHotspotGlow() {
  if (!hovered) return;
  const t = performance.now() / 300;
  ctx.save();
  ctx.strokeStyle = `rgba(255, 210, 125, ${0.55 + 0.35 * Math.sin(t)})`;
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.arc(hovered.x, hovered.y, hovered.r + 6, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#ffd27d';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(hovered.label.toUpperCase(), hovered.x, hovered.y - hovered.r - 16);
  ctx.restore();
}

function draw() {
  drawScene(ctx, state);
  drawCat(ctx, dialogue.catTalked > 0 || state.progress >= 4);
  drawMira(ctx, mira);
  drawHotspotGlow();
  // Dialogue box.
  if (dialogueVisible(dialogue)) {
    els.dialogue.classList.remove('hidden');
    els.dialogueText.textContent = dialogue.text;
  } else {
    els.dialogue.classList.add('hidden');
  }
  // Clock face in the top bar mirrors the room's clock.
  els.clockFace.textContent = state.wound ? '12:00' : '11:47';
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!SHOT) {
    stepMira(mira, dt);
    if (pendingAction && !mira.walking) {
      const action = pendingAction;
      pendingAction = null;
      action();
    }
    if (won && now > winAt && els.endEl.classList.contains('hidden')) {
      const elapsed = performance.now() - state.startTime;
      els.endStats.innerHTML = `
        <div>The Great Clock chimes midnight — on time, for the first time in years.</div>
        <div>Time: <b>${fmtTime(elapsed)}</b> · Clicks: <b>${state.clicks}</b> · Hints from Barnaby: <b>${dialogue.catTalked}</b></div>`;
      els.endEl.classList.remove('hidden');
    }
  }
  draw();
  requestAnimationFrame(frame);
}

// ---- screenshot states: ?shot=start|play|end&seed=1 sets a fixed scene ----
function applyShot() {
  if (!SHOT) return;
  state.mode = 'playing';
  els.titleEl.classList.add('hidden');
  if (SHOT === 'start') {
    state.mode = 'title';
    els.titleEl.classList.remove('hidden');
    mira.x = 830;
    mira.targetX = 830;
  } else if (SHOT === 'play') {
    state.oilTaken = true;
    state.drawerOiled = true;
    state.drawerOpen = true;
    state.keyTaken = true;
    state.progress = 3;
    selected = 'key';
    mira.x = 430;
    mira.targetX = 300;
    mira.walking = true;
    mira.facing = 1;
    mira.bob = 0.6;
    hovered = HOTSPOTS[0];
    dialogue.catTalked = 1;
    say(dialogue, catLine(3, 0), 600);
    renderInventory();
  } else if (SHOT === 'end') {
    state.oilTaken = true;
    state.keyTaken = true;
    state.wound = true;
    state.progress = 4;
    state.clicks = 23;
    state.startTime = performance.now() - 268000;
    mira.x = 330;
    mira.targetX = 330;
    mira.facing = 1;
    dialogue.catTalked = 2;
    say(dialogue, catLine(4, 0), 600);
    renderInventory();
    els.endStats.innerHTML = `
      <div>The Great Clock chimes midnight — on time, for the first time in years.</div>
      <div>Time: <b>04:28</b> · Clicks: <b>23</b> · Hints from Barnaby: <b>2</b></div>`;
    els.endEl.classList.remove('hidden');
  }
  draw();
}

renderInventory();
state.mode = 'title';
applyShot();
requestAnimationFrame(frame);
