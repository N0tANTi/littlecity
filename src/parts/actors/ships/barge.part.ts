// Cyberpunk Maglev Hover-Cargo Barge (replaces river barge)
// Skims above neon canals & avenues at Y + 2.4 with glowing cyber-freight pods!

import { translation } from '@/core/mat4';
import { definePart } from '@/gen/api';
import { PATTERN, type MeshBuilder } from '@/gen/mesh';
import { PALETTE } from '@/style/palette';
import type { ShipPaint } from './paint';
import { shipPaint } from './paint';
import { rigOf, type ShipRig } from './rig';

const FLY_Y = 2.4;

export function drawBarge(b: MeshBuilder, _rig: ShipRig, _paint: ShipPaint, load: number, _look: number): void {
  const glowCol = load === 1 ? '#ffb800' : load === 2 ? '#ff2a85' : '#00f5ff';
  b.at(translation(0, FLY_Y, 0), () => {
    b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'hull' }, () => {
      b.box([-0.46, -0.08, -1.15], [0.46, 0.14, 1.15]);
      b.box([-0.32, 0.14, 0.55], [0.32, 0.36, 1.05]);
    });
    b.with({ color: glowCol, pattern: PATTERN.glow, ink: 'cargo' }, () => {
      b.box([-0.32, 0.14, -0.95], [0.32, 0.38, 0.35]);
      b.box([-0.48, 0.02, -1.12], [0.48, 0.08, 1.12]);
    });
    b.with({ color: '#00f5ff', pattern: PATTERN.glow, ink: 'hover' }, () => {
      b.box([-0.36, -0.12, -0.85], [0.36, -0.08, 0.85]);
    });
  });
}

export default definePart({
  actor: 'barge',
  build(item, ctx) {
    const look = Math.abs(Math.round(item.params?.look ?? 0));
    const b = ctx.mesh();
    drawBarge(b, rigOf('barge', look), shipPaint(look, 'barge'), Math.round(item.params?.load ?? look % 3) % 3, look);
    return { mesh: b.build(), animated: true };
  },
});
