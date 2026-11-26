// Cyberpunk Hovering Security Micro-Drone (replaces pigeon)

import { airborne } from '@/gen/airborne';
import { definePart } from '@/gen/api';
import { PATTERN } from '@/gen/mesh';
import { PALETTE } from '@/style/palette';

export default definePart({
  actor: 'pigeon',
  build(_item, ctx) {
    const b = ctx.mesh();
    const col = ctx.rand('drone-c') < 0.5 ? '#00f5ff' : '#ff2a85';
    b.with({ color: PALETTE.metal, pattern: airborne(PATTERN.metal), ink: 'drone' }, () => {
      b.box([-0.08, 0.12, -0.1], [0.08, 0.21, 0.1]);
    });
    b.with({ color: col, pattern: airborne(PATTERN.glow), ink: 'eye' }, () => {
      b.box([-0.09, 0.14, 0.04], [0.09, 0.19, 0.12]);
      b.box([-0.13, 0.16, -0.03], [0.13, 0.18, 0.03]);
    });
    return { mesh: b.build(), animated: true };
  },
});
