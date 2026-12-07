// puzzles.js — the chain: oil, drawer, key, clock. Each hotspot knows
// where it is, what it says, and what it does when Mira reaches it.
export function makeState() {
  return {
    progress: 0, // 0 start, 1 oil taken, 2 drawer oiled, 3 key found, 4 clock wound
    oilTaken: false,
    drawerOiled: false,
    drawerOpen: false,
    keyTaken: false,
    wound: false,
    clicks: 0,
    startTime: performance.now(),
  };
}

export const HOTSPOTS = [
  {
    id: 'clock',
    label: 'The Great Clock',
    x: 150, y: 300, r: 110,
    walkTo: { x: 300, y: 560 },
  },
  {
    id: 'drawer',
    label: 'The Stuck Drawer',
    x: 1010, y: 523, r: 70,
    walkTo: { x: 950, y: 560 },
  },
  {
    id: 'oil',
    label: 'Oil Can',
    x: 1036, y: 220, r: 60,
    walkTo: { x: 950, y: 560 },
  },
  {
    id: 'cat',
    label: 'Barnaby the Cat',
    x: 300, y: 620, r: 70,
    walkTo: { x: 420, y: 560 },
  },
  {
    id: 'window',
    label: 'The Round Window',
    x: 1075, y: 150, r: 95,
    walkTo: { x: 950, y: 560 },
  },
];

export function hotspotAt(x, y) {
  for (const h of HOTSPOTS) {
    if (Math.hypot(x - h.x, y - h.y) < h.r) return h;
  }
  return null;
}

export function inventoryOf(state) {
  const items = [];
  if (state.oilTaken) items.push({ id: 'oil', name: 'Oil Can' });
  if (state.keyTaken) items.push({ id: 'key', name: 'Brass Key' });
  return items;
}
