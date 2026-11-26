// Cyberpunk Holographic Monolith Pillars & Floating Data-Totems (replaces all organic trees & bushes!)
// Every tree block becomes a sleek obsidian tech-projector beaming levitating neon holographic prisms,
// concentric orbital energy rings, and vertical laser data-columns!

import { CELL_H, keyX, keyY, keyZ } from '@/core/grid';
import { compose, rotationY, scaling, translation, type Mat4Like } from '@/core/mat4';
import type { RolesOf } from '@/core/vocab';
import { defineGenerator } from '@/gen/api';
import { MeshBuilder, PATTERN } from '@/gen/mesh';
import { rngOf, type Rng } from '@/parts/ground/kit';
import { TREE } from '@/style/ground';
import { PALETTE } from '@/style/palette';

export type TreeRole = RolesOf<'tree'>;

const HOLO_NEONS = ['#00f5ff', '#ff2a85', '#ffb800', '#b44cff', '#00ffaa'] as const;

export function mixedSpecies(roll: number): TreeRole {
  return roll < TREE.mixRound ? 'round-tree' : roll < TREE.mixRound + TREE.mixCypress ? 'cypress' : 'bush';
}

export const TREE_ROLES: TreeRole[] = [
  'palm',
  'willow',
  'pine',
  'planter-tree',
  'fruit-tree',
  'grove-tree',
  'round-tree',
  'cypress',
  'bush',
];

function drawHoloPillar(b: MeshBuilder, r: Rng, species: TreeRole): void {
  const c1 = HOLO_NEONS[Math.floor(r('hc1') * HOLO_NEONS.length)]!;
  const c2 = HOLO_NEONS[(Math.floor(r('hc1') * HOLO_NEONS.length) + 1) % HOLO_NEONS.length]!;
  const variant = species === 'bush' ? 2 : species === 'cypress' || species === 'pine' ? 0 : species === 'planter-tree' ? 1 : Math.floor(r('hv') * 3);

  // Dark titanium hexagonal emitter pedestal
  b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'pedestal' }, () => {
    b.lathe([[0.22, 0], [0.22, 0.08], [0.16, 0.14], [0, 0.14]], { segments: 6 });
  });
  b.with({ color: c1, pattern: PATTERN.glow, ink: 'base-ring' }, () => {
    b.lathe([[0.23, 0.05], [0.23, 0.085], [0.165, 0.085]], { segments: 6 });
  });

  if (variant === 0) {
    // 1) Towering Holographic Crystal Obelisk + twin levitating neon data-rings!
    const h = 1.35 + r('hh') * 0.55;
    b.with({ color: c1, pattern: PATTERN.glow, ink: 'holo-core' }, () => {
      b.lathe([[0.04, 0.2], [0.12, 0.42], [0.09, h * 0.82], [0, h]], { segments: 4, smooth: false });
    });
    // Twin concentric floating orbital halo rings
    b.with({ color: c2, pattern: PATTERN.glow, ink: 'holo-rings' }, () => {
      for (const ry of [h * 0.38, h * 0.66]) {
        const rad = ry < h * 0.5 ? 0.24 : 0.18;
        b.lathe([[rad - 0.025, ry - 0.018], [rad, ry - 0.018], [rad, ry + 0.018], [rad - 0.025, ry + 0.018]], { segments: 12 });
      }
    });
  } else if (variant === 1) {
    // 2) Segmented Floating Holo-Totem Column (stacked levitating neon holographic slices!)
    const slices = 5;
    for (let i = 0; i < slices; i++) {
      const y = 0.24 + i * 0.22;
      const w = 0.24 - i * 0.02;
      b.at(rotationY(i * 0.35), () => {
        b.with({ color: i % 2 === 0 ? c1 : c2, pattern: PATTERN.glow, ink: `slice${i}` }, () => {
          b.boxAt([0, y, 0], [w, 0.09, w]);
        });
      });
    }
    // Central laser beam core
    b.with({ color: '#ffffff', pattern: PATTERN.glow, ink: 'beam' }, () => {
      b.boxAt([0, 0.14, 0], [0.036, 1.35, 0.036]);
    });
  } else {
    // 3) Compact Cyber-Beacon Emitter Node (4 steel prongs framing a levitating neon diamond!)
    b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'prongs' }, () => {
      for (let i = 0; i < 4; i++) {
        b.at(rotationY((i * Math.PI) / 2), () => b.box([0.13, 0.12, -0.02], [0.16, 0.52, 0.02]));
      }
    });
    b.with({ color: c1, pattern: PATTERN.glow, ink: 'diamond' }, () => {
      b.lathe([[0, 0.28], [0.11, 0.46], [0, 0.66]], { segments: 4, smooth: false });
    });
  }
}

export function drawTree(b: MeshBuilder, species: TreeRole, seed: number, _withCompanion = false): void {
  drawHoloPillar(b, rngOf(seed), species);
}

export default defineGenerator({
  kind: 'tree',
  build(s, plan) {
    const anchors: Record<string, Mat4Like> = {};
    const out = new MeshBuilder({ ink: s.id });
    const given = plan.roles.get(s.id)?.role;
    for (const cell of s.cells) {
      const r = rngOf(s.seed);
      const species: TreeRole = given !== undefined && given in Object.fromEntries(TREE_ROLES.map((k) => [k, true])) ? (given as TreeRole) : mixedSpecies(r('species'));
      const scale = 0.95 + r('scale') * 0.25;
      out.at(compose(translation(keyX(cell) + 0.5, keyY(cell) * CELL_H, keyZ(cell) + 0.5), scaling(scale)), () =>
        drawTree(out, species, s.seed),
      );
    }
    return { mesh: out.build(), anchors };
  },
});
