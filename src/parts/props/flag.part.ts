// Cyberpunk Vertical Holographic Cyber-Banners & Laser Data-Poles (replaces medieval cloth flags)

import { definePart } from '@/gen/api';
import { PATTERN } from '@/gen/mesh';
import { PALETTE } from '@/style/palette';

const NEONS = ['#00f5ff', '#ff2a85', '#ffb800', '#b44cff', '#00ffaa'] as const;

export default definePart({
  prop: 'flag',
  build(item, ctx) {
    const b = ctx.mesh();
    const variant = item.variant ?? 'pennant';
    const col = NEONS[(((item.params?.color ?? Math.floor(ctx.rand('fc') * 5)) % NEONS.length) + NEONS.length) % NEONS.length]!;
    const h = variant === 'pole' ? 1.35 : 0.72;

    // Carbon-steel holographic antenna mast
    b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'mast' }, () => {
      b.boxAt([0, 0, 0], [0.036, h, 0.036], { skip: ['bottom'] });
    });
    // Glowing holographic banner blade & tip beacon
    b.with({ color: col, pattern: PATTERN.glow, ink: 'holo-banner' }, () => {
      b.box([0.02, h - 0.42, -0.014], [0.34, h - 0.04, 0.014]);
      b.boxAt([0, h, 0], [0.065, 0.065, 0.065]);
    });
    return { mesh: b.build() };
  },
});
