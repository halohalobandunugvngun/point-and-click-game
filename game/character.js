// character.js — the people of the attic: Mira, who walks where you click,
// and Barnaby the cat, who remembers everything and says so.
export function makeMira(x, y) {
  return { x, y, targetX: x, facing: 1, walking: false, bob: 0 };
}

export function stepMira(mira, dt) {
  const dx = mira.targetX - mira.x;
  const SPEED = 190;
  if (Math.abs(dx) > 4) {
    mira.walking = true;
    mira.facing = dx > 0 ? 1 : -1;
    mira.x += Math.sign(dx) * Math.min(Math.abs(dx), SPEED * dt);
    mira.bob += dt * 11;
  } else {
    mira.walking = false;
  }
}

export function drawMira(ctx, mira) {
  const bobY = mira.walking ? Math.abs(Math.sin(mira.bob)) * -4 : 0;
  const x = mira.x;
  const y = mira.y + bobY;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(mira.facing, 1);
  // Dress: teal, flared, with an apron.
  ctx.fillStyle = '#2e7f7a';
  ctx.beginPath();
  ctx.moveTo(0, -58);
  ctx.lineTo(-16, 0);
  ctx.lineTo(16, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8e0cc';
  ctx.beginPath();
  ctx.moveTo(-8, -52);
  ctx.lineTo(8, -52);
  ctx.lineTo(11, -12);
  ctx.lineTo(-11, -12);
  ctx.closePath();
  ctx.fill();
  // Legs and shoes.
  ctx.fillStyle = '#3a2a1a';
  const step = mira.walking ? Math.sin(mira.bob) * 7 : 0;
  ctx.fillRect(-9 + step, -2, 6, 12);
  ctx.fillRect(3 - step, -2, 6, 12);
  // Arms.
  ctx.strokeStyle = '#2e7f7a';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-8, -48);
  ctx.lineTo(-16 + (mira.walking ? Math.sin(mira.bob) * 4 : 0), -28);
  ctx.moveTo(8, -48);
  ctx.lineTo(16 - (mira.walking ? Math.sin(mira.bob) * 4 : 0), -28);
  ctx.stroke();
  // Head, hair bun, face.
  ctx.fillStyle = '#f0c8a0';
  ctx.beginPath();
  ctx.arc(0, -70, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a2c15';
  ctx.beginPath();
  ctx.arc(0, -74, 13, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-4, -84, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2a1a10';
  ctx.beginPath();
  ctx.arc(5, -71, 1.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawCat(ctx, awake) {
  // Barnaby, curled on the cushion: grey, striped, tail wrapped round.
  const x = 300;
  const y = 622;
  ctx.save();
  ctx.translate(x, y);
  // Tail, swishing slowly.
  const swish = Math.sin(performance.now() / 900) * 6;
  ctx.strokeStyle = '#8a8f98';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(-38, 6);
  ctx.quadraticCurveTo(-58, 2 + swish, -52, -14 + swish);
  ctx.stroke();
  // Body.
  ctx.fillStyle = '#9aa0ab';
  ctx.beginPath();
  ctx.ellipse(0, 0, 44, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(60, 64, 72, 0.6)';
  ctx.lineWidth = 3;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 14, -20);
    ctx.lineTo(i * 14 + 4, 16);
    ctx.stroke();
  }
  // Head with ears.
  ctx.fillStyle = '#9aa0ab';
  ctx.beginPath();
  ctx.arc(36, -16, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(24, -26);
  ctx.lineTo(28, -38);
  ctx.lineTo(34, -27);
  ctx.moveTo(40, -28);
  ctx.lineTo(46, -38);
  ctx.lineTo(50, -26);
  ctx.closePath();
  ctx.fill();
  // Eyes: closed while asleep, green slits while awake.
  if (awake) {
    ctx.fillStyle = '#3f7a3a';
    ctx.beginPath();
    ctx.ellipse(31, -18, 3, 4, 0, 0, Math.PI * 2);
    ctx.ellipse(42, -18, 3, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = '#3c4048';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(28, -18);
    ctx.quadraticCurveTo(31, -15, 34, -18);
    ctx.moveTo(39, -18);
    ctx.quadraticCurveTo(42, -15, 45, -18);
    ctx.stroke();
  }
  // Nose and whiskers.
  ctx.fillStyle = '#d98a94';
  ctx.beginPath();
  ctx.moveTo(48, -12);
  ctx.lineTo(54, -12);
  ctx.lineTo(51, -8);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
