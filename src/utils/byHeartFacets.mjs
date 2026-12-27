// A field of triangles cut like the heart's, colored by the topic variables in topics.css.
// Plain JavaScript so the local editor (tools/cms) draws the same one as the site.

/** The <svg> markup. Seeded, so it is the same on every build. */
export function facetField(className) {
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const cols = 13, rows = 7;
  const grid = Array.from({ length: rows + 1 }, (_, y) =>
    Array.from({ length: cols + 1 }, (_, x) => [
      x * 100 + (x && x < cols ? (random() - 0.5) * 80 : 0),
      y * 100 + (y && y < rows ? (random() - 0.5) * 80 : 0),
    ]),
  );
  let polygons = '';
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const [a, b, c, d] = [grid[y][x], grid[y][x + 1], grid[y + 1][x + 1], grid[y + 1][x]];
    for (const tri of random() > 0.5 ? [[a, b, c], [a, c, d]] : [[a, b, d], [b, c, d]]) {
      // Deep on the left, under the words; brighter toward the photo.
      const across = Math.max(0, x / cols - 0.3) / 0.7;
      const bright = random() < across * 0.55;
      const share = Math.min(100, Math.round(bright ? 35 + random() * 60 : across * 90 + random() * 35));
      const fill = `color-mix(in oklab, var(${bright ? '--t-bright' : '--t-mid'}) ${share}%, var(--t-deep))`;
      polygons += `<polygon points="${tri.join(' ')}" style="fill:${fill};stroke:${fill}"/>`;
    }
  }
  return `<svg class="${className}" viewBox="0 0 ${cols * 100} ${rows * 100}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${polygons}</svg>`;
}
