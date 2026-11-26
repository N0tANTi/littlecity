// Cyberpunk Aerial Dreadnought / Flying Star-Cruiser (replaces sailing galleon)
// Hovers high in the megacity airspace (Y + 5.6) with angular stealth hull, wide swept delta wings,
// glowing cyan/magenta plasma nacelles, bridge visor, and ventral anti-gravity rings!

import { translation } from '@/core/mat4';
import { definePart } from '@/gen/api';
import { PATTERN, type MeshBuilder } from '@/gen/mesh';
import { PALETTE } from '@/style/palette';
import { shipPaint, type ShipPaint } from './paint';
import { rigOf, type ShipRig } from './rig';

const FLY_Y = 5.6;

export function drawGalleon(b: MeshBuilder, _rig: ShipRig, _paint: ShipPaint): void {
  b.at(translation(0, FLY_Y, 0), () => {
    // Main stealth fuselage (long sleek obsidian-titanium hull, +Z forward)
    b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'hull' }, () => {
      b.box([-0.52, -0.18, -2.1], [0.52, 0.36, 1.4]);
      b.box([-0.38, -0.12, 1.4], [0.38, 0.24, 2.5]);
      b.box([-0.2, -0.06, 2.5], [0.2, 0.14, 3.15]);
      // Elevated command bridge superstructure
      b.box([-0.34, 0.36, -1.45], [0.34, 0.72, -0.15]);
      // Swept heavy delta hover-wings
      b.box([-1.85, 0.0, -1.55], [1.85, 0.12, -0.35]);
      b.box([-1.2, 0.02, -0.35], [1.2, 0.14, 0.55]);
      // Twin twin-boom rear thruster nacelles
      for (const s of [-1, 1]) {
        b.box([s * 1.45 - 0.22, -0.16, -2.35], [s * 1.45 + 0.22, 0.24, -0.65]);
      }
      // Dorsal comms fin
      b.box([-0.03, 0.72, -1.35], [0.03, 1.35, -0.8]);
    });

    // Blazing electric cyan cockpit bridge visor & forward sensor array
    b.with({ color: '#00f5ff', pattern: PATTERN.glow, ink: 'visor' }, () => {
      b.box([-0.36, 0.48, -0.2], [0.36, 0.62, -0.11]);
      // Longitudinal neon hull stripes
      for (const s of [-1, 1]) {
        b.box([s * 0.525, 0.12, -1.9], [s * 0.545, 0.19, 1.35]);
        b.box([s * 1.85, 0.03, -1.5], [s * 1.88, 0.1, -0.4]);
      }
      // Ventral anti-gravity plasma pads
      b.box([-0.32, -0.21, -1.2], [0.32, -0.17, -0.4]);
      b.box([-0.26, -0.21, 0.55], [0.26, -0.17, 1.2]);
    });

    // Hot cyber-magenta rear plasma engine exhausts & beacon tip
    b.with({ color: '#ff2a85', pattern: PATTERN.glow, ink: 'thrusters' }, () => {
      for (const s of [-1, 1]) {
        b.box([s * 1.45 - 0.16, -0.08, -2.42], [s * 1.45 + 0.16, 0.16, -2.32]);
      }
      b.box([-0.34, -0.06, -2.18], [0.34, 0.22, -2.08]);
      b.box([-0.05, 1.34, -1.12], [0.05, 1.44, -1.02]);
    });
  });
}

export default definePart({
  actor: 'galleon',
  build(item, ctx) {
    const look = Math.abs(Math.round(item.params?.look ?? 0));
    const b = ctx.mesh();
    drawGalleon(b, rigOf('galleon', look), shipPaint(look, 'galleon'));
    return { mesh: b.build(), animated: true };
  },
});
