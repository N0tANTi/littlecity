// Blade Runner Flying Spinner / Cyber-Shuttle (replaces sailboat)
// Cruises at mid-skyscraper altitude (Y + 3.6) with glowing cyan canopy & hot-magenta tail thrusters!

import { translation } from '@/core/mat4';
import { definePart } from '@/gen/api';
import { PATTERN } from '@/gen/mesh';
import { PALETTE } from '@/style/palette';

export default definePart({
  actor: 'sailboat',
  build(item, ctx) {
    const b = ctx.mesh();
    const look = Math.abs(Math.round(item.params?.look ?? 0));
    const alt = 3.2 + (look % 4) * 0.85;
    const accent = look % 3 === 0 ? '#00f5ff' : look % 3 === 1 ? '#ff2a85' : '#ffb800';
    b.at(translation(0, alt, 0), () => {
      b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'spinner' }, () => {
        b.box([-0.24, -0.06, -0.46], [0.24, 0.14, 0.42]);
        b.box([-0.16, -0.04, 0.42], [0.16, 0.1, 0.68]);
        // Side hover-pod nacelles
        for (const s of [-1, 1]) {
          b.box([s * 0.28 - 0.06, -0.08, -0.42], [s * 0.28 + 0.06, 0.09, 0.32]);
        }
      });
      // Glowing cyber windshield canopy + forward headlights
      b.with({ color: accent, pattern: PATTERN.glow, ink: 'canopy' }, () => {
        b.box([-0.17, 0.12, -0.14], [0.17, 0.22, 0.28]);
        b.box([-0.15, 0.01, 0.66], [0.15, 0.06, 0.72]);
      });
      // Blazing hot-magenta rear jet tail-bar + ventral anti-grav strip
      b.with({ color: '#ff2a85', pattern: PATTERN.glow, ink: 'tail' }, () => {
        b.box([-0.28, 0.0, -0.5], [0.28, 0.08, -0.44]);
      });
      b.with({ color: '#00f5ff', pattern: PATTERN.glow, ink: 'hover' }, () => {
        b.box([-0.22, -0.1, -0.28], [0.22, -0.06, 0.28]);
      });
    });
    return { mesh: b.build(), animated: true };
  },
});
