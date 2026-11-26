// Cyberpunk Neon Street Kiosk Pods / Cyber-Ramen Terminals (replaces striped wooden market stalls!)

import { CELL_H, DIR4, keyX, keyY, keyZ, S, type Dir4 } from '@/core/grid';
import { compose, rotationY, translation, type Mat4Like } from '@/core/mat4';
import { defineGenerator } from '@/gen/api';
import { MeshBuilder, PATTERN } from '@/gen/mesh';
import { readFront, type StallRole } from '@/rules/roles/ground-props';
import { PALETTE } from '@/style/palette';

export const STALL_ROLES: readonly StallRole[] = ['market-stall', 'fish-stall', 'flower-stall'];
const KIOSK_NEONS = ['#ff2a85', '#00f5ff', '#ffb800', '#b44cff', '#00ffaa'] as const;

export default defineGenerator({
  kind: 'stall',
  build(s, plan) {
    const anchors: Record<string, Mat4Like> = {};
    const b = new MeshBuilder({ ink: s.id });
    const tags = plan.tags.get(s.id);
    const front = (readFront(tags) ?? S) as Dir4;
    const yaw = Math.atan2(DIR4[front]![0], DIR4[front]![1]);
    const n1 = KIOSK_NEONS[((s.seed % KIOSK_NEONS.length) + KIOSK_NEONS.length) % KIOSK_NEONS.length]!;
    const n2 = KIOSK_NEONS[(((s.seed + 2) % KIOSK_NEONS.length) + KIOSK_NEONS.length) % KIOSK_NEONS.length]!;

    for (const cell of s.cells) {
      b.at(compose(translation(keyX(cell) + 0.5, keyY(cell) * CELL_H, keyZ(cell) + 0.5), rotationY(yaw)), () => {
        // Matte-obsidian armored cyber-kiosk booth
        b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'booth' }, () => {
          b.box([-0.38, 0, -0.32], [0.38, 0.38, 0.28], { skip: ['bottom'] });
          b.box([-0.42, 0.72, -0.36], [0.42, 0.84, 0.36]);
          for (const sx of [-0.36, 0.36]) b.box([sx - 0.03, 0.38, -0.3], [sx + 0.03, 0.72, -0.24]);
        });
        // Glowing vending hologram display screen & counter neon bar
        b.with({ color: n1, pattern: PATTERN.glow, ink: 'screen' }, () => {
          b.box([-0.32, 0.4, -0.24], [0.32, 0.68, -0.18]);
          b.box([-0.4, 0.34, 0.25], [0.4, 0.39, 0.3]);
        });
        // Cantilevered rooftop neon sign header
        b.with({ color: n2, pattern: PATTERN.glow, ink: 'marquee' }, () => {
          b.box([-0.4, 0.84, 0.16], [0.4, 1.04, 0.24]);
          b.box([-0.44, 0.74, -0.37], [0.44, 0.8, 0.37], { skip: ['bottom', 'top'] });
        });
      });
    }
    return { mesh: b.build(), anchors };
  },
});
