// High-Speed Blade Runner Flying Spinner Car (replaces swift) — zips in figure-8 airlanes around skyscrapers!

import { airborne } from '@/gen/airborne';
import { definePart } from '@/gen/api';
import { PATTERN } from '@/gen/mesh';
import { PALETTE } from '@/style/palette';

export default definePart({
  actor: 'swift',
  build(_item, ctx) {
    const b = ctx.mesh();
    const isCyan = ctx.rand('spinner-hue') < 0.55;
    const headCol = isCyan ? '#00f5ff' : '#ffb800';
    const tailCol = isCyan ? '#ff2a85' : '#00f5ff';
    // Aerodynamic obsidian hover-car chassis (+Z forward)
    b.with({ color: PALETTE.metal, pattern: airborne(PATTERN.metal), ink: 'spinner' }, () => {
      b.box([-0.15, -0.04, -0.34], [0.15, 0.09, 0.36]);
      for (const s of [-1, 1]) b.box([s * 0.18 - 0.04, -0.05, -0.3], [s * 0.18 + 0.04, 0.06, 0.24]);
    });
    // Glowing canopy & bright forward headlights
    b.with({ color: headCol, pattern: airborne(PATTERN.glow), ink: 'headlights' }, () => {
      b.box([-0.11, 0.07, -0.08], [0.11, 0.14, 0.22]);
      b.box([-0.15, -0.01, 0.34], [0.15, 0.05, 0.4]);
    });
    // Long blazing neon light-trail thruster bar behind the spinner!
    b.with({ color: tailCol, pattern: airborne(PATTERN.glow), ink: 'trail' }, () => {
      b.box([-0.16, 0.0, -0.58], [0.16, 0.06, -0.33]);
    });
    return { mesh: b.build(), animated: true };
  },
});
