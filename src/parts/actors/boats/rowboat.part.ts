// Cyberpunk Low-Altitude Cyber-Skiff / Hover-Pod (replaces rowboat)

import { translation, type Vec3 } from '@/core/mat4';
import { definePart } from '@/gen/api';
import { PATTERN } from '@/gen/mesh';
import { BOATS } from '@/style/boats';
import { PALETTE } from '@/style/palette';
import { hullShape, type HullSpec } from './hull';

export function rowboatSpec(): HullSpec {
  return {
    length: BOATS.rowLength,
    beam: BOATS.rowBeam,
    freeboard: 0.085,
    bowRise: 0.06,
    sternRise: 0.02,
    draft: 0.05,
    widest: 0.42,
    transom: 0.7,
    bowPoint: 1,
    stemRake: 0.4,
    transomRake: 0.14,
    round: 0.38,
    vee: 0.85,
    skin: 0.022,
    strake: 0.03,
    boot: 0.016,
    sole: 0.012,
    stations: 9,
  };
}

export function rowboatBow(): Vec3 {
  return hullShape(rowboatSpec()).stemHead;
}

export default definePart({
  actor: 'rowboat',
  build(item, ctx) {
    const b = ctx.mesh();
    const look = Math.abs(Math.round(item.params?.look ?? 0));
    const accent = look % 2 === 0 ? '#00f5ff' : '#ff2a85';
    b.at(translation(0, 1.85, 0), () => {
      b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'skiff' }, () => {
        b.box([-0.16, -0.04, -0.34], [0.16, 0.09, 0.34]);
      });
      b.with({ color: accent, pattern: PATTERN.glow, ink: 'trim' }, () => {
        b.box([-0.18, 0.02, -0.32], [0.18, 0.06, 0.32]);
        b.box([-0.12, -0.07, -0.22], [0.12, -0.04, 0.22]);
      });
    });
    return { mesh: b.build(), animated: true };
  },
});
