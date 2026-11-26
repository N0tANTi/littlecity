// Cyberpunk High-Altitude Interceptor Corvette (replaces galley)
// Razor-sharp sleek cyber-cruiser flying at Y + 6.4 above the skyline!

import { translation } from '@/core/mat4';
import { definePart } from '@/gen/api';
import { PATTERN, type MeshBuilder } from '@/gen/mesh';
import { PALETTE } from '@/style/palette';
import { shipPaint, type ShipPaint } from './paint';
import { rigOf, type ShipRig } from './rig';

const FLY_Y = 6.4;

export function drawGalley(b: MeshBuilder, _rig: ShipRig, _paint: ShipPaint): void {
  b.at(translation(0, FLY_Y, 0), () => {
    b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'hull' }, () => {
      b.box([-0.36, -0.12, -2.0], [0.36, 0.24, 1.3]);
      b.box([-0.22, -0.08, 1.3], [0.22, 0.16, 2.65]);
      // Razor-sharp forward-swept stealth wings
      b.box([-1.6, 0.0, -1.2], [1.6, 0.09, -0.45]);
      b.box([-0.95, 0.02, -0.45], [0.95, 0.1, 0.45]);
    });
    b.with({ color: '#ff2a85', pattern: PATTERN.glow, ink: 'trim' }, () => {
      b.box([-0.24, 0.24, -0.4], [0.24, 0.36, 0.9]);
      b.box([-1.62, 0.02, -1.18], [1.62, 0.08, -0.5]);
    });
    b.with({ color: '#00f5ff', pattern: PATTERN.glow, ink: 'afterburner' }, () => {
      b.box([-0.28, -0.06, -2.1], [0.28, 0.16, -1.98]);
      b.box([-0.14, -0.02, 2.6], [0.14, 0.09, 2.75]);
    });
  });
}

export default definePart({
  actor: 'galley',
  build(item, ctx) {
    const look = Math.abs(Math.round(item.params?.look ?? 0));
    const b = ctx.mesh();
    drawGalley(b, rigOf('galley', look), shipPaint(look, 'galley'));
    return { mesh: b.build(), animated: true };
  },
});
