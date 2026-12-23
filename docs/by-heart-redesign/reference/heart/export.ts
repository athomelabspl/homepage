import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const [app, out] = process.argv.slice(2);
(async () => {
  const load = (f: string) => import(pathToFileURL(`${app}/src/heart/${f}.ts`).href);
  const [g, p, d, m] = await Promise.all(['geometry', 'paint', 'drawings', 'motion'].map(load));
  const heart = (look: object) => p.heartPaint(look, 'dark').map((c: object, i: number) => ({ points: g.PIECE_POINTS[i], ...c }));
  const notes = Object.fromEntries(['mug', 'tulip', 'candy', 'clapper', 'cloche', 'popcorn'].map((id) => [id,
    Object.fromEntries([true, false].map((s) => [s ? 'saved' : 'unsaved',
      d.paintedNote(id, 60, s, 'light').map((x: any) => ({ points: d.svgPoints(x.points), fill: x.fill }))]))]));
  const levels = Object.fromEntries(p.HEART_LEVELS.map((level: string) => [level, heart({ kind: 'level', level })]));
  const landing = m.LANDING.map((s: any) => ({ ...s, ...g.NODES[s.corner], ...m.sparkShapes(s.corner) }));
  writeFileSync(out, 'const HEART_DATA=' + JSON.stringify({ boxes: g.HEART_BOXES, logo: heart({ kind: 'logo' }), levels, notes, noteBox: d.NOTE_BOX, groups: m.GLINT_GROUPS, landing, sparkMs: m.SPARK_MS }) + ';');
})();
