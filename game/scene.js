// scene.js — the attic itself, painted in code: wall, floor, window, clock,
// workbench, shelf and rug. No images: every plank and gear is drawn here.
export const ROOM = { floorY: 560 };

export function drawScene(ctx, state) {
  drawWall(ctx);
  drawWindow(ctx, state);
  drawClock(ctx, state);
  drawShelf(ctx, state);
  drawWorkbench(ctx, state);
  drawRug(ctx);
  drawCushion(ctx, state);
}

function drawWall(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, 560);
  g.addColorStop(0, '#3a2417');
  g.addColorStop(1, '#54341e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 560);
  // Wall planks.
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.18)';
  ctx.lineWidth = 2;
  for (let y = 60; y < 560; y += 62) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
  }
  // Roof beams.
  ctx.fillStyle = '#2a1a10';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(300, 0);
  ctx.lineTo(0, 190);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(1280, 0);
  ctx.lineTo(980, 0);
  ctx.lineTo(1280, 190);
  ctx.closePath();
  ctx.fill();
  // Floor boards.
  const fg = ctx.createLinearGradient(0, 560, 0, 720);
  fg.addColorStop(0, '#6b4423');
  fg.addColorStop(1, '#4a2c15');
  ctx.fillStyle = fg;
  ctx.fillRect(0, 560, 1280, 160);
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.25)';
  for (let x = 0; x < 1280; x += 106) {
    ctx.beginPath();
    ctx.moveTo(x, 560);
    ctx.lineTo(x - 30, 720);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.fillRect(0, 556, 1280, 5);
}

function drawWindow(ctx, state) {
  const cx = 1075;
  const cy = 150;
  const r = 92;
  // Night sky in the round window.
  const sky = ctx.createRadialGradient(cx - 20, cy - 20, 10, cx, cy, r);
  sky.addColorStop(0, '#1c2f5e');
  sky.addColorStop(1, '#0a1230');
  ctx.fillStyle = sky;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  // Stars.
  ctx.fillStyle = '#e8eef2';
  const stars = [[1020, 95], [1060, 80], [1110, 110], [1035, 140], [1125, 165], [1085, 200], [1015, 185]];
  for (const [x, y] of stars) {
    ctx.beginPath();
    ctx.arc(x, y, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  // The moon, big and low — the reason the clock matters tonight.
  ctx.fillStyle = '#f4ead0';
  ctx.beginPath();
  ctx.arc(cx + 18, cy - 8, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(190, 175, 140, 0.5)';
  ctx.beginPath();
  ctx.arc(cx + 8, cy - 16, 7, 0, Math.PI * 2);
  ctx.arc(cx + 28, cy + 4, 5, 0, Math.PI * 2);
  ctx.fill();
  // Window frame: spokes and rim.
  ctx.strokeStyle = '#2a1a10';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx - r, cy);
  ctx.lineTo(cx + r, cy);
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx, cy + r);
  ctx.stroke();
  ctx.fillStyle = 'rgba(244, 234, 208, 0.08)';
  ctx.beginPath();
  ctx.moveTo(cx - r, cy + r);
  ctx.lineTo(cx + r, cy + 10);
  ctx.lineTo(cx + r, cy + r);
  ctx.closePath();
  ctx.fill();
  // Moonlight pool on the floor.
  ctx.fillStyle = 'rgba(180, 200, 255, 0.07)';
  ctx.beginPath();
  ctx.ellipse(cx - 60, 640, 150, 42, -0.2, 0, Math.PI * 2);
  ctx.fill();
}

function drawClock(ctx, state) {
  // The Great Clock: the room's focal point, tall and dark, face glowing faintly.
  const x = 150;
  const top = 120;
  ctx.fillStyle = '#241407';
  ctx.fillRect(x - 78, top, 156, 440);
  ctx.fillStyle = '#3a2410';
  ctx.fillRect(x - 68, top + 10, 136, 420);
  // Carved top.
  ctx.fillStyle = '#1c0f05';
  ctx.beginPath();
  ctx.moveTo(x - 78, top);
  ctx.lineTo(x, top - 42);
  ctx.lineTo(x + 78, top);
  ctx.closePath();
  ctx.fill();
  // Face.
  const fx = x;
  const fy = 240;
  const fr = 62;
  const glow = state.wound ? 'rgba(255, 220, 130, 0.35)' : 'rgba(255, 220, 130, 0.12)';
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(fx, fy, fr + 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f4ead0';
  ctx.beginPath();
  ctx.arc(fx, fy, fr, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7a5a20';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(fx, fy, fr, 0, Math.PI * 2);
  ctx.stroke();
  // Numerals as ticks.
  ctx.fillStyle = '#3a2a12';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const tx = fx + Math.sin(a) * (fr - 12);
    const ty = fy - Math.cos(a) * (fr - 12);
    ctx.beginPath();
    ctx.arc(tx, ty, i % 3 === 0 ? 4 : 2, 0, Math.PI * 2);
    ctx.fill();
  }
  // Hands: 11:47, or midnight when wound.
  const mins = state.wound ? 0 : 47;
  const hours = state.wound ? 0 : 11;
  const ma = (mins / 60) * Math.PI * 2;
  const ha = ((hours % 12) / 12 + mins / 720) * Math.PI * 2;
  ctx.strokeStyle = '#2a1a10';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(fx, fy);
  ctx.lineTo(fx + Math.sin(ha) * 34, fy - Math.cos(ha) * 34);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(fx, fy);
  ctx.lineTo(fx + Math.sin(ma) * 50, fy - Math.cos(ma) * 50);
  ctx.stroke();
  ctx.fillStyle = '#2a1a10';
  ctx.beginPath();
  ctx.arc(fx, fy, 5, 0, Math.PI * 2);
  ctx.fill();
  // Pendulum window.
  ctx.fillStyle = '#120a04';
  ctx.fillRect(x - 40, 330, 80, 130);
  const swing = state.wound ? Math.sin(performance.now() / 380) * 0.5 : 0;
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, 340);
  ctx.lineTo(x + Math.sin(swing) * 34, 340 + Math.cos(swing) * 88);
  ctx.stroke();
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.arc(x + Math.sin(swing) * 34, 340 + Math.cos(swing) * 88, 13, 0, Math.PI * 2);
  ctx.fill();
}

function drawShelf(ctx, state) {
  // Shelf above the workbench: the oil can waits here.
  ctx.fillStyle = '#2a1a10';
  ctx.fillRect(880, 250, 300, 12);
  ctx.fillStyle = '#3a2410';
  ctx.fillRect(880, 262, 300, 6);
  if (!state.oilTaken) {
    // Oil can: brass body, long spout, round handle.
    ctx.fillStyle = '#b98a2f';
    ctx.fillRect(1010, 196, 52, 54);
    ctx.fillStyle = '#8a651f';
    ctx.fillRect(1010, 196, 52, 10);
    ctx.strokeStyle = '#b98a2f';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(1062, 210);
    ctx.lineTo(1096, 190);
    ctx.stroke();
    ctx.strokeStyle = '#8a651f';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(1004, 222, 14, Math.PI * 0.5, Math.PI * 1.5);
    ctx.stroke();
    ctx.fillStyle = '#f4ead0';
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('OIL', 1036, 228);
  }
  // Books and a gear on the shelf.
  ctx.fillStyle = '#7a3b2e';
  ctx.fillRect(900, 214, 16, 36);
  ctx.fillStyle = '#2e5a7a';
  ctx.fillRect(918, 206, 16, 44);
  ctx.fillStyle = '#5a7a2e';
  ctx.fillRect(936, 220, 16, 30);
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.arc(1140, 232, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2410';
  ctx.beginPath();
  ctx.arc(1140, 232, 6, 0, Math.PI * 2);
  ctx.fill();
}

function drawWorkbench(ctx, state) {
  // Workbench with the stuck drawer.
  ctx.fillStyle = '#4a2c15';
  ctx.fillRect(860, 470, 340, 18);
  ctx.fillStyle = '#3a2210';
  ctx.fillRect(870, 488, 16, 72);
  ctx.fillRect(1174, 488, 16, 72);
  // Drawer front: pulled out when open, with the dark cavity behind it.
  const drawerY = state.drawerOpen ? 516 : 492;
  ctx.fillStyle = state.drawerOpen ? '#5a3a1a' : '#6b4423';
  ctx.fillRect(920, drawerY, 180, 62);
  ctx.strokeStyle = '#2a1a10';
  ctx.lineWidth = 3;
  ctx.strokeRect(920, drawerY, 180, 62);
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.arc(1010, drawerY + 31, 8, 0, Math.PI * 2);
  ctx.fill();
  if (state.drawerOpen) {
    // The brass key, found inside the cavity.
    ctx.fillStyle = '#2a1a10';
    ctx.fillRect(920, 492, 180, 24);
    if (!state.keyTaken) {
      ctx.strokeStyle = '#e8c85a';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(975, 504, 9, 0, Math.PI * 2);
      ctx.moveTo(984, 504);
      ctx.lineTo(1024, 504);
      ctx.moveTo(1014, 504);
      ctx.lineTo(1014, 513);
      ctx.moveTo(1024, 504);
      ctx.lineTo(1024, 513);
      ctx.stroke();
    }
  } else if (state.drawerOiled) {
    ctx.fillStyle = 'rgba(255, 210, 125, 0.25)';
    ctx.fillRect(920, 492, 180, 62);
  }
  // Tools on the bench: hammer, screwdriver, scattered gears.
  ctx.fillStyle = '#8a651f';
  ctx.fillRect(1120, 448, 8, 22);
  ctx.fillStyle = '#5a3a1a';
  ctx.fillRect(1112, 440, 24, 10);
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.arc(880, 460, 10, 0, Math.PI * 2);
  ctx.arc(1160, 462, 8, 0, Math.PI * 2);
  ctx.fill();
}

function drawRug(ctx) {
  ctx.fillStyle = '#6e2f28';
  ctx.beginPath();
  ctx.ellipse(640, 640, 330, 52, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(640, 640, 300, 42, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#8a3b32';
  ctx.beginPath();
  ctx.ellipse(640, 640, 210, 28, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawCushion(ctx, state) {
  // The cat's cushion, bottom left — and Barnaby asleep on it until spoken to.
  ctx.fillStyle = '#7a5a8a';
  ctx.beginPath();
  ctx.ellipse(300, 648, 110, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5a3a6a';
  ctx.beginPath();
  ctx.ellipse(300, 640, 96, 24, 0, 0, Math.PI * 2);
  ctx.fill();
}
