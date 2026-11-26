// Cyberpunk Skyscraper Curtain-Wall Ribbon Windows & Neon Shopfronts
// Wide horizontal glass ribbons framed in sleek dark carbon-steel mullions so tall skyscrapers
// read as luminous modern Neo-Tokyo / Night City towers.

import { CELL_H } from '@/core/grid';
import { translation, type Mat4Like } from '@/core/mat4';
import { definePart } from '@/gen/api';
import { PATTERN, type MeshBuilder } from '@/gen/mesh';
import { PALETTE } from '@/style/palette';
import { bar, circlePts, face, plate, rectPts, shrink, slab, type P2 } from './lib';

const DEPTH = 0.032;
const NEON_STRIP = ['#00f5ff', '#ff2a85', '#ffb800', '#b44cff', '#00e6a8'] as const;

function glass(b: MeshBuilder, pts: readonly P2[], z: number): void {
  b.with({ color: PALETTE.glass, pattern: PATTERN.glass }, () => face(b, pts, z));
}

export default definePart({
  feature: 'window',
  build(item, ctx) {
    const b = ctx.mesh();
    const variant = item.variant ?? 'square';
    const y = item.params?.lift ?? 0;
    const zp = DEPTH + 0.004;
    const zb = zp + 0.003;
    const neon = NEON_STRIP[Math.floor(ctx.rand('win-neon') * NEON_STRIP.length)]!;
    let sill: [number, number, number] = [0, 0.2 + y, 0.06];
    const anchors: Record<string, Mat4Like> = {};
    b.setColor(PALETTE.metal).setInk('window');

    const ribbon = (w: number, hgt: number, y0: number, dividers = 2): void => {
      const outline = rectPts(w, hgt, y0);
      plate(b, outline, 0, DEPTH);
      const pane = shrink(outline, 0.028);
      glass(b, pane, zp);
      const x0 = -w / 2 + 0.028, x1 = w / 2 - 0.028;
      const a = y0 + 0.028, c = y0 + hgt - 0.028;
      for (let i = 1; i <= dividers; i++) {
        const mx = x0 + ((x1 - x0) * i) / (dividers + 1);
        bar(b, mx, a, mx, c, 0.018, zb);
      }
      // Sleek aluminum ledge below ribbon window
      slab(b, -w / 2 - 0.02, w / 2 + 0.02, y0 - 0.024, y0, 0, 0.055);
      sill = [0, y0, 0.055];
    };

    if (variant === 'shopfront') {
      // Ground-floor cyber arcade / neon storefront with glowing horizontal neon header bar!
      const y0 = 0.06 + y * 0.3;
      b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'riser' }, () => slab(b, -0.4, 0.4, y0, y0 + 0.09, 0, 0.05));
      ribbon(0.78, 0.44, y0 + 0.09, 2);
      // Glowing neon storefront marquee sign!
      b.with({ color: neon, pattern: PATTERN.glow, ink: 'board' }, () => slab(b, -0.42, 0.42, y0 + 0.55, y0 + 0.65, 0, 0.065));
      sill = [0, y0 + 0.09, 0.05];
      anchors['awning-mount'] = translation(0, y0 + 0.65, 0.065);
    } else if (variant === 'bay') {
      // Protruding cyberpunk glass observation pod with neon under-glow strip
      const y0 = 0.16 + y, w = 0.62, hgt = 0.46, out = 0.14;
      b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'bay' }, () => {
        slab(b, -w / 2, w / 2, y0, y0 + hgt, 0, out, ['n']);
        const zf = out + 0.004;
        glass(b, rectPts(w - 0.07, hgt - 0.08, y0 + 0.04), zf);
        bar(b, -0.1, y0 + 0.04, -0.1, y0 + hgt - 0.04, 0.018, zf + 0.003);
        bar(b, 0.1, y0 + 0.04, 0.1, y0 + hgt - 0.04, 0.018, zf + 0.003);
      });
      b.with({ color: neon, pattern: PATTERN.glow, ink: 'bay-neon' }, () => {
        slab(b, -w / 2, w / 2, y0 - 0.032, y0, 0.02, out + 0.01);
      });
      sill = [0, y0, out];
    } else if (variant === 'rose' || variant === 'round') {
      const r = variant === 'rose' ? 0.17 : 0.12;
      const cy = CELL_H / 2;
      plate(b, circlePts(r, 0, cy, 16), 0, DEPTH);
      glass(b, circlePts(r - 0.03, 0, cy, 16), zp);
      sill = [0, cy - r, DEPTH];
    } else if (variant === 'slit') {
      ribbon(0.24, 0.44, 0.18 + y, 0);
    } else if (variant === 'tall' || variant === 'pointed' || variant === 'arched') {
      // Tall floor-to-ceiling skyscraper curtain glass bay
      ribbon(0.64, 0.5, 0.14 + y, 2);
    } else {
      // Standard wide skyscraper horizontal ribbon window
      ribbon(0.7, 0.42, 0.18 + y, 2);
    }

    anchors.window = translation(...sill);
    return { mesh: b.build(), anchors };
  },
});
