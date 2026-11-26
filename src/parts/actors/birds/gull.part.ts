// Cyberpunk Aerial Patrol Shuttle (replaces gull) — cruises high around the megacity skyline!

import { airborne } from '@/gen/airborne';
import { definePart } from '@/gen/api';
import { PATTERN } from '@/gen/mesh';
import { PALETTE } from '@/style/palette';

export default definePart({
  actor: 'gull',
  build(_item, ctx) {
    const b = ctx.mesh();
    // Sleek dark obsidian VTOL cyber-shuttle body (+Z forward)
    b.with({ color: PALETTE.metal, pattern: airborne(PATTERN.metal), ink: 'shuttle' }, () => {
      b.box([-0.14, -0.04, -0.3], [0.14, 0.09, 0.3]);
      b.box([-0.32, 0.0, -0.14], [0.32, 0.05, 0.1]);
    });
    // Electric cyan cockpit & side wingtip lights
    b.with({ color: '#00f5ff', pattern: airborne(PATTERN.glow), ink: 'canopy' }, () => {
      b.box([-0.11, 0.06, 0.02], [0.11, 0.13, 0.26]);
      b.box([-0.35, 0.01, -0.1], [-0.29, 0.05, 0.08]);
      b.box([0.29, 0.01, -0.1], [0.35, 0.05, 0.08]);
    });
    // Blazing hot-magenta rear afterburner trail
    b.with({ color: '#ff2a85', pattern: airborne(PATTERN.glow), ink: 'thruster' }, () => {
      b.box([-0.12, -0.01, -0.44], [0.12, 0.06, -0.29]);
    });
    return { mesh: b.build(), animated: true };
  },
});
