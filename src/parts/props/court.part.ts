// Cyberpunk Hover-Landing Deck Beacon Pylons (replaces pastoral sports court hoops, nets & goals)

import { DIR4, type Dir4 } from '@/core/grid';
import { definePart } from '@/gen/api';
import { PATTERN, type MeshBuilder } from '@/gen/mesh';
import { PALETTE } from '@/style/palette';

function local(face: Dir4 | undefined, dx: number, dz: number): [number, number] {
  const [zx, zz] = face !== undefined ? DIR4[face]! : [0, 1];
  return [dx * zz - dz * zx, dx * zx + dz * zz];
}
function faceOf(at: unknown): Dir4 | undefined {
  return (at as { face?: Dir4 }).face;
}

function cyberPylon(b: MeshBuilder, h: number, color: string): void {
  b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'pylon' }, () => {
    b.box([-0.045, 0, -0.045], [0.045, h, 0.045], { skip: ['bottom'] });
  });
  b.with({ color, pattern: PATTERN.glow, ink: 'beacon' }, () => {
    b.box([-0.06, h - 0.08, -0.06], [0.06, h + 0.04, 0.06]);
  });
}

export const courtHoop = definePart({
  prop: 'court-hoop',
  build(item, ctx) {
    const b = ctx.mesh();
    const [ox, oz] = local(faceOf(item.at), item.params?.dx ?? 0, item.params?.dz ?? 0);
    b.translate(ox, 0, oz);
    cyberPylon(b, 0.55, '#00f5ff');
    return { mesh: b.build() };
  },
});

export const courtNet = definePart({
  prop: 'court-net',
  build(item, ctx) {
    const b = ctx.mesh();
    const [ox, oz] = local(faceOf(item.at), item.params?.dx ?? 0, item.params?.dz ?? 0);
    b.translate(ox, 0, oz);
    const half = (item.params?.span ?? 2) / 2;
    // Glowing cyber landing-pad laser guide line between two low bollards
    b.with({ color: '#00f5ff', pattern: PATTERN.glow, ink: 'laser' }, () => {
      b.box([-half, 0.02, -0.025], [half, 0.055, 0.025]);
    });
    return { mesh: b.build() };
  },
});

export const courtGoal = definePart({
  prop: 'court-goal',
  build(item, ctx) {
    const b = ctx.mesh();
    const [ox, oz] = local(faceOf(item.at), item.params?.dx ?? 0, item.params?.dz ?? 0);
    b.translate(ox, 0, oz);
    cyberPylon(b, 0.42, '#ff2a85');
    return { mesh: b.build() };
  },
});

export const umpireChair = definePart({
  prop: 'umpire-chair',
  build(item, ctx) {
    const b = ctx.mesh();
    const [ox, oz] = local(faceOf(item.at), item.params?.dx ?? 0, item.params?.dz ?? 0);
    b.translate(ox, 0, oz);
    cyberPylon(b, 0.36, '#ffb800');
    return { mesh: b.build() };
  },
});
