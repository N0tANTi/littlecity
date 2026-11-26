// Cyberpunk Sleek Dark-Steel Glass Holo-Canopy (replaces striped cloth awnings)

import { definePart } from '@/gen/api';
import { PATTERN } from '@/gen/mesh';
import { PALETTE } from '@/style/palette';

const NEONS = ['#00f5ff', '#ff2a85', '#ffb800', '#b44cff', '#00ffaa'] as const;

export default definePart({
  prop: 'awning',
  build(item, ctx) {
    const b = ctx.mesh();
    const neon = NEONS[(((item.params?.color ?? 0) % NEONS.length) + NEONS.length) % NEONS.length]!;
    const w = 0.78, out = 0.28;
    const x0 = -w / 2 - 0.02, x1 = w / 2 - 0.02;
    b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'canopy' }, () => {
      b.box([x0, -0.05, 0], [x1, 0.01, out]);
    });
    b.with({ color: neon, pattern: PATTERN.glow, ink: 'canopy-neon' }, () => {
      b.box([x0 - 0.01, -0.06, out - 0.03], [x1 + 0.01, 0.015, out + 0.02]);
    });
    return { mesh: b.build() };
  },
});
