// Cyberpunk Floating Holographic Plasma Core Monuments (replaces stone fountains & wells!)

import { CELL_H, keyX, keyY, keyZ } from '@/core/grid';
import { multiply, rotationY, translation, type Mat4, type Mat4Like } from '@/core/mat4';
import { defineGenerator } from '@/gen/api';
import { MeshBuilder, PATTERN } from '@/gen/mesh';
import { fountainSocketId, fountainSockets, type FountainRole } from '@/rules/roles/ground-props';
import { PALETTE } from '@/style/palette';
import type { FountainAnchors } from './draw';

export const FOUNTAIN_ROLES: FountainRole[] = ['tiered-fountain', 'well', 'birdbath', 'basin'];

export function drawFountain(b: MeshBuilder, role: FountainRole, seed: number, _color = 0, _jets = true): FountainAnchors {
  const isBig = role === 'tiered-fountain';
  const c1 = seed % 2 === 0 ? '#00f5ff' : '#ff2a85';
  const c2 = seed % 2 === 0 ? '#ff2a85' : '#00f5ff';
  const baseR = isBig ? 0.44 : 0.32;
  const coreH = isBig ? 1.15 : 0.78;

  // Stepped dark titanium reactor plinth
  b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'plinth' }, () => {
    b.lathe([[baseR, 0], [baseR, 0.1], [baseR * 0.78, 0.18], [0, 0.18]], { segments: 8 });
  });
  b.with({ color: c1, pattern: PATTERN.glow, ink: 'plinth-ring' }, () => {
    b.lathe([[baseR + 0.015, 0.06], [baseR + 0.015, 0.11], [baseR * 0.8, 0.11]], { segments: 8 });
  });
  // Central vertical plasma beam
  b.with({ color: '#ffffff', pattern: PATTERN.glow, ink: 'beam' }, () => {
    b.lathe([[0.04, 0.18], [0.028, coreH + 0.2]], { segments: 8, capTop: true });
  });
  // Giant levitating glowing holographic octahedral crystal core!
  b.with({ color: c1, pattern: PATTERN.glow, ink: 'core' }, () => {
    b.lathe([[0, coreH - 0.34], [isBig ? 0.24 : 0.16, coreH], [0, coreH + 0.34]], { segments: 4, smooth: false });
  });
  // Orbiting glowing secondary energy ring
  b.with({ color: c2, pattern: PATTERN.glow, ink: 'orbit' }, () => {
    const rr = isBig ? 0.38 : 0.27;
    b.lathe([[rr - 0.03, coreH - 0.025], [rr, coreH - 0.025], [rr, coreH + 0.025], [rr - 0.03, coreH + 0.025]], { segments: 14 });
  });
  // 4 angled emitter fins around pedestal
  b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'emitters' }, () => {
    for (let i = 0; i < 4; i++) {
      b.at(rotationY((i * Math.PI) / 2), () => b.box([baseR * 0.72, 0.1, -0.03], [baseR * 0.88, 0.48, 0.03]));
    }
  });
  return {};
}

export default defineGenerator({
  kind: 'fountain',
  build(s, plan) {
    const anchors: Record<string, Mat4Like> = {};
    const b = new MeshBuilder({ ink: s.id });
    const given = plan.roles.get(s.id)?.role;
    const role: FountainRole = given !== undefined && (FOUNTAIN_ROLES as readonly string[]).includes(given) ? (given as FountainRole) : 'basin';
    for (const cell of s.cells) {
      const origin = translation(keyX(cell) + 0.5, keyY(cell) * CELL_H, keyZ(cell) + 0.5);
      let local: FountainAnchors = {};
      b.at(origin, () => {
        local = drawFountain(b, role, s.seed, s.color);
      });
      for (const socket of fountainSockets(role)) {
        const at = local[socket.name] as Mat4 | undefined;
        if (at) anchors[fountainSocketId(cell, socket)] = multiply(origin, at);
      }
    }
    return { mesh: b.build(), anchors };
  },
});
