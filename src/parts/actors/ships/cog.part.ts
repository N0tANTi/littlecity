// Cyberpunk Heavy Aerial Cargo Freighter (replaces merchant cog)
// Hovers at Y + 4.4 carrying glowing neon plasma containers between megacity towers!

import { translation } from '@/core/mat4';
import { definePart } from '@/gen/api';
import { PATTERN, type MeshBuilder } from '@/gen/mesh';
import { PALETTE } from '@/style/palette';
import { shipPaint, type ShipPaint } from './paint';
import { rigOf, type ShipRig } from './rig';

const FLY_Y = 4.4;

export function drawCog(b: MeshBuilder, _rig: ShipRig, _paint: ShipPaint): void {
  b.at(translation(0, FLY_Y, 0), () => {
    // Heavy industrial dark titanium freighter frame
    b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'hull' }, () => {
      b.box([-0.55, -0.14, -1.55], [0.55, 0.24, 1.45]);
      // Forward cockpit module
      b.box([-0.4, 0.24, 0.65], [0.4, 0.56, 1.55]);
      // Quad corner hover-thruster pods
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          b.box([sx * 0.72 - 0.18, -0.18, sz * 0.95 - 0.24], [sx * 0.72 + 0.18, 0.18, sz * 0.95 + 0.24]);
        }
      }
    });
    // Glowing cyber-amber & cyan cargo canisters strapped to the spine
    b.with({ color: '#ffb800', pattern: PATTERN.glow, ink: 'cargo-a' }, () => {
      b.box([-0.36, 0.24, -1.25], [0.36, 0.54, -0.45]);
    });
    b.with({ color: '#00f5ff', pattern: PATTERN.glow, ink: 'cargo-b' }, () => {
      b.box([-0.36, 0.24, -0.3], [0.36, 0.54, 0.45]);
      // Cockpit neon visor
      b.box([-0.42, 0.34, 1.5], [0.42, 0.48, 1.58]);
      // Quad anti-gravity hover glow under pods
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          b.box([sx * 0.72 - 0.13, -0.22, sz * 0.95 - 0.18], [sx * 0.72 + 0.13, -0.17, sz * 0.95 + 0.18]);
        }
      }
    });
    // Rear hot-magenta thruster bar
    b.with({ color: '#ff2a85', pattern: PATTERN.glow, ink: 'exhaust' }, () => {
      b.box([-0.4, -0.04, -1.62], [0.4, 0.14, -1.54]);
    });
  });
}

export default definePart({
  actor: 'cog',
  build(item, ctx) {
    const look = Math.abs(Math.round(item.params?.look ?? 0));
    const b = ctx.mesh();
    drawCog(b, rigOf('cog', look), shipPaint(look, 'cog'));
    return { mesh: b.build(), animated: true };
  },
});
