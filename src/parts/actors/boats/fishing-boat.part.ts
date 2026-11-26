// Cyberpunk Armored Hover-Patrol Craft (replaces fishing boat)
// Cruises at Y + 2.8 with glowing cyan/amber searchlight & neon hull trim!

import { translation } from '@/core/mat4';
import { definePart } from '@/gen/api';
import { PATTERN } from '@/gen/mesh';
import { BOATS } from '@/style/boats';
import { PALETTE } from '@/style/palette';
import type { HullSpec } from './hull';

export function fishingBoatSpec(): HullSpec {
  return {
    length: BOATS.fishLength,
    beam: BOATS.fishBeam,
    freeboard: 0.135,
    bowRise: 0.115,
    sternRise: 0.03,
    draft: 0.11,
    widest: 0.45,
    transom: 0.78,
    bowPoint: 0.82,
    stemRake: 0.32,
    transomRake: 0.1,
    round: 0.32,
    vee: 0.75,
    skin: 0.028,
    strake: 0.05,
    boot: 0.026,
    sole: 0.088,
    stations: 10,
  };
}

export default definePart({
  actor: 'fishing-boat',
  build(item, ctx) {
    const b = ctx.mesh();
    const look = Math.abs(Math.round(item.params?.look ?? 0));
    const alt = 2.6 + (look % 3) * 0.7;
    b.at(translation(0, alt, 0), () => {
      b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'patrol' }, () => {
        b.box([-0.26, -0.07, -0.52], [0.26, 0.15, 0.56]);
        b.box([-0.2, 0.15, -0.1], [0.2, 0.32, 0.32]);
        for (const s of [-1, 1]) b.box([s * 0.32 - 0.06, -0.09, -0.46], [s * 0.32 + 0.06, 0.1, 0.38]);
      });
      b.with({ color: '#00f5ff', pattern: PATTERN.glow, ink: 'lights' }, () => {
        b.box([-0.21, 0.2, 0.28], [0.21, 0.29, 0.34]);
        b.box([-0.26, -0.11, -0.35], [0.26, -0.07, 0.35]);
      });
      b.with({ color: '#ffb800', pattern: PATTERN.glow, ink: 'beacon' }, () => {
        b.box([-0.14, 0.32, 0.06], [0.14, 0.38, 0.18]);
      });
      b.with({ color: '#ff2a85', pattern: PATTERN.glow, ink: 'thruster' }, () => {
        b.box([-0.24, -0.01, -0.56], [0.24, 0.1, -0.5]);
      });
    });
    return { mesh: b.build(), animated: true };
  },
});
