import fs from 'node:fs';
import path from 'node:path';

const outDir = path.resolve('backend/uploads/seed');
fs.mkdirSync(outDir, { recursive: true });

function makeBeadSvg(grid, palette, bgColor = '#B81D13') {
  const rows = grid.length;
  const cols = grid[0].length;
  const size = 512;
  const pad = 54;
  const cell = Math.floor((size - pad * 2) / Math.max(rows, cols));
  const offsetX = Math.floor((size - cols * cell) / 2);
  const offsetY = Math.floor((size - rows * cell) / 2);
  const r = cell * 0.45;
  const holeR = cell * 0.16;

  let circles = '';
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const ch = grid[y][x];
      const color = palette[ch];
      if (!color) continue;
      const cx = (offsetX + x * cell + cell / 2).toFixed(1);
      const cy = (offsetY + y * cell + cell / 2).toFixed(1);
      circles += `<circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="${color}" stroke="rgba(0,0,0,0.22)" stroke-width="1.5"/>`;
      circles += `<circle cx="${(Number(cx) - r * 0.24).toFixed(1)}" cy="${(Number(cy) - r * 0.24).toFixed(1)}" r="${(r * 0.22).toFixed(1)}" fill="rgba(255,255,255,0.32)"/>`;
      circles += `<circle cx="${cx}" cy="${cy}" r="${holeR.toFixed(1)}" fill="${bgColor}" opacity="0.9"/>`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <radialGradient id="bg" cx="50%" cy="42%" r="65%">
      <stop offset="0%" stop-color="#D42D1E"/>
      <stop offset="100%" stop-color="${bgColor}"/>
    </radialGradient>
  </defs>
  <rect width="512" height="512" fill="url(#bg)"/>
  <g>${circles}</g>
</svg>`;
}

const specs = {
  'papa-noel-mini.svg': {
    grid: [
      '....RRRR....',
      '...RRRRRR...',
      '...RRRRRR...',
      '..WWWWWWWW..',
      '..WPPPPPPW..',
      '..WPBPBPBW..',
      '..WPPPRPPW..',
      '..WWWWWWWW..',
      '.WWWWWWWWWW.',
      '.WWWWWWWWWW.',
      '..WWWWWWWW..',
      '...WWWWWW...',
    ],
    palette: { R: '#F43F5E', W: '#FFFFFF', P: '#FCD5B5', B: '#0F172A' },
  },
  'arbol-diy-kit.svg': {
    grid: [
      '.....YY.....',
      '....YYYY....',
      '.....GG.....',
      '....GGGG....',
      '...GGRGGG...',
      '...GGGGGG...',
      '..GGGYYGGG..',
      '..GGGGGGGG..',
      '.GGBGGGGGRG.',
      '.GGGGGGGGGG.',
      'GGGGGGGGGGGG',
      '....BBBB....',
      '....BBBB....',
    ],
    palette: { Y: '#FACC15', G: '#16A34A', R: '#EF4444', B: '#78350F' },
  },
  'muneco-nieve-iman.svg': {
    grid: [
      '....KKKK....',
      '....KKKK....',
      '...KKKKKK...',
      '...WWWWWW...',
      '..WWBWWBWW..',
      '..WWWOOWWW..',
      '...RRRRRR...',
      '..WWWWWWWW..',
      '..WWWKWWWW..',
      '..WWWWWWWW..',
      '..WWWKWWWW..',
      '...WWWWWW...',
    ],
    palette: { K: '#1E293B', W: '#F8FAFC', B: '#0F172A', O: '#F97316', R: '#DC2626' },
  },
  'baston-caramelo-llavero.svg': {
    grid: [
      '....RRRR....',
      '...RRWWWR...',
      '..RR....WW..',
      '..WW....RR..',
      '..RR....WW..',
      '........RR..',
      '........WW..',
      '........RR..',
      '........WW..',
      '........RR..',
      '........WW..',
      '........RR..',
    ],
    palette: { R: '#F43F5E', W: '#FFFFFF' },
  },
  'estrella-belen-adorno.svg': {
    grid: [
      '.....YY.....',
      '.....YY.....',
      '....YYYY....',
      '.YYYYLLYYYY.',
      '..YYLLLLYY..',
      '...YYLLYY...',
      '...YYYYYY...',
      '..YYY..YYY..',
      '.YYY....YYY.',
      '.YY......YY.',
    ],
    palette: { Y: '#FBBF24', L: '#FEF08A' },
  },
  'pack-navidad-familiar.svg': {
    grid: [
      '..YY....GG..',
      '.YYYY..GGGG.',
      '..YY..GGRGGG',
      '......GGGGGG',
      '..RR....BB..',
      '.RRRR..BBBB.',
      '.RWWWR.BOOB.',
      '.RRRR..BBBB.',
      '..RR....BB..',
      'YYYYYYYYYYYY',
      'GGGGGGGGGGGG',
    ],
    palette: { Y: '#FACC15', G: '#22C55E', R: '#EF4444', W: '#FFFFFF', B: '#92400E', O: '#FDE047' },
  },
};

for (const [filename, data] of Object.entries(specs)) {
  fs.writeFileSync(path.join(outDir, filename), makeBeadSvg(data.grid, data.palette));
}
console.log('Generated 6 SVG seed assets in', outDir);
