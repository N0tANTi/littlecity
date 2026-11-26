// Cyberpunk Neon Energy-Turbine Rotor Blades (replaces wooden windmill sails)
// Matte carbon-steel turbine blades edged in blazing electric cyan & magenta plasma!

import { compose, rotationZ, translation } from '@/core/mat4';
import { definePart } from '@/gen/api';
import { PATTERN } from '@/gen/mesh';
import { WINDMILL } from '@/style/houses';
import { PALETTE } from '@/style/palette';

export default definePart({
  actor: 'windmill-sails',
  build(item, ctx) {
    const b = ctx.mesh();
    const L = item.params?.size ?? WINDMILL.sail;
    const rest = Math.PI / 4 + (ctx.rand('rest') - 0.5) * 0.4;
    for (let k = 0; k < 3; k++) {
      b.at(compose(rotationZ(rest + (k * Math.PI * 2) / 3), translation(0, 0, 0.02)), () => {
        b.setInk(`blade${k}`);
        // Sleek dark carbon-steel aero blade
        b.with({ color: PALETTE.metal, pattern: PATTERN.metal }, () => {
          b.box([-0.032, 0.06, -0.016], [0.055, L, 0.016]);
        });
        // Blazing electric cyan neon leading edge!
        b.with({ color: '#00f5ff', pattern: PATTERN.glow }, () => {
          b.box([-0.044, 0.14, -0.012], [-0.026, L * 0.96, 0.012]);
        });
      });
    }
    // Glowing hot-magenta energy turbine hub
    b.with({ color: '#ff2a85', pattern: PATTERN.glow, ink: 'hub' }, () => b.box([-0.065, -0.065, -0.02], [0.065, 0.065, 0.07]));
    return { mesh: b.build(), animated: true };
  },
});
