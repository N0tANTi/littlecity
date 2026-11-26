// Cyberpunk Rooftop Exhaust Stacks & Communications Relay Vents
// Replaces rustic brick cottage chimneys with sleek metallic rooftop cooling vents + neon beacon.

import { translation } from '@/core/mat4';
import { definePart } from '@/gen/api';
import { PATTERN } from '@/gen/mesh';
import { PALETTE } from '@/style/palette';

export default definePart({
  feature: 'chimney',
  build(item, ctx) {
    const b = ctx.mesh();
    const h = Math.min(0.45, item.params?.height ?? 0.28 + ctx.rand('h') * 0.1);
    const w = 0.16;
    b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'vent' }, () => {
      b.boxAt([0, -0.15, 0], [w, h + 0.15, w], { skip: ['bottom'] });
      b.boxAt([0, h, 0], [w + 0.05, 0.04, w + 0.05]);
    });
    // Subtle glowing status LED strip on rooftop vent
    const led = ctx.rand('led') < 0.5 ? '#00f5ff' : '#ff2a85';
    b.with({ color: led, pattern: PATTERN.glow, ink: 'vent-led' }, () => {
      b.boxAt([0, h - 0.04, 0], [w + 0.02, 0.025, w + 0.02], { skip: ['bottom', 'top'] });
    });
    return { mesh: b.build(), anchors: { 'chimney-top': translation(0, h + 0.06, 0) } };
  },
});
