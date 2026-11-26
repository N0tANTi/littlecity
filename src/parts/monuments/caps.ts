// Tower tops. Each is drawn round the local origin, which is the centre of
// the top of the tower's body (the top of its highest cell), and returns the
// local frames of the sockets a cap owns: 'tower-top' and 'flag-mount'.
//
// `r` is the body's radius (round towers) or half-width (square towers) at
// the top.

import { rotationY, translation, type Mat4Like } from '@/core/mat4';
import { PATTERN, type ColorInput, type MeshBuilder } from '@/gen/mesh';
import { MONUMENTS } from '@/style/monuments';
import { PALETTE } from '@/style/palette';
import { around, ball, TAU } from './kit';

export interface CapLook {
  stone: ColorInput;
  roof: ColorInput;
  /** 0–1, seeded per tower: small differences in rise and overhang. */
  vary: number;
}

type Sockets = Record<string, Mat4Like>;
const tip = (y: number): Sockets => ({ 'tower-top': translation(0, y, 0), 'flag-mount': translation(0, y, 0) });

/** A finial: a little stem and ball, where a flag's pole stands. */
function finial(b: MeshBuilder, y: number, color: ColorInput = PALETTE.yellow): number {
  b.with({ color, pattern: PATTERN.none, ink: 'finial' }, () => {
    b.lathe([[0.022, y - 0.03], [0.016, y + 0.05]], { segments: 6 });
    ball(b, 0, y + 0.075, 0, 0.04, 0.04, 8);
  });
  return y + 0.115;
}

/** The corbel table under a round roof: the wall swells out to carry the eave. */
function roundCorbel(b: MeshBuilder, r: number, out: number, drop = 0.13): void {
  b.with({ color: PALETTE.stoneShade, pattern: PATTERN.none, ink: 'corbel' }, () =>
    b.lathe(
      [
        [r, -drop],
        [r + out * 0.55, -drop * 0.55],
        [r + out, -drop * 0.3],
        [r + out, 0],
      ],
      { segments: 18 },
    ),
  );
}

/** Cyber Surveillance Tower Cap: glowing holographic ring + radar mast. */
export function coneCap(b: MeshBuilder, r: number, look: CapLook, _rise = MONUMENTS.coneRise): Sockets {
  const out = 0.06;
  roundCorbel(b, r, out, 0.14);
  b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'crown' }, () =>
    b.lathe([[r + out, 0], [r + out, 0.22], [r * 0.72, 0.22], [r * 0.72, 0.44], [0, 0.44]], { segments: 18 }),
  );
  b.with({ color: look.roof, pattern: PATTERN.glow, ink: 'neon-ring' }, () =>
    b.lathe([[r + out + 0.02, 0.18], [r + out + 0.02, 0.24], [r * 0.72, 0.24]], { segments: 18 }),
  );
  const mastTop = 1.45 + look.vary * 0.35;
  b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'mast' }, () => b.lathe([[0.035, 0.44], [0.014, mastTop]], { segments: 8, capTop: true }));
  b.with({ color: look.roof, pattern: PATTERN.glow, ink: 'beacon' }, () => ball(b, 0, mastTop + 0.035, 0, 0.048, 0.048, 8));
  return tip(mastTop + 0.09);
}

/** Dovecote: a low cone with a little open lantern where the birds go in. */
export function dovecoteCap(b: MeshBuilder, r: number, look: CapLook): Sockets {
  const out = 0.04;
  roundCorbel(b, r, out, 0.1);
  const eave = r + MONUMENTS.towerEave;
  const h = 0.42;
  b.with({ color: look.roof, pattern: PATTERN.shingles, ink: 'roof' }, () =>
    b.lathe([[r + out - 0.01, 0], [eave, -0.015], [eave, 0.03], [eave * 0.6, h * 0.45], [0.13, h]], { segments: 18 }),
  );
  b.with({ color: PALETTE.white, pattern: PATTERN.none, ink: 'lantern' }, () => {
    around(b, 6, 0.1, 0, () => b.boxAt([0, h - 0.01, 0], [0.035, 0.15, 0.035]));
    b.lathe([[0.13, h - 0.01], [0.13, h + 0.01]], { segments: 10 });
  });
  b.with({ color: look.roof, pattern: PATTERN.shingles, ink: 'lantern-roof' }, () =>
    b.lathe([[0.17, h + 0.13], [0.17, h + 0.15], [0, h + 0.33]], { segments: 10, capBottom: true }),
  );
  const sockets = tip(finial(b, h + 0.32));
  sockets.perch = translation(0, h + 0.02, 0.15);
  return sockets;
}

/** Cyber Orbital Defense Tower Crown (replaces medieval castle battlements with floating neon halo & radar spire!). */
export function battlementCap(b: MeshBuilder, r: number, look: CapLook): Sockets {
  const out = 0.08;
  const R = r + out;
  b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'crown' }, () => {
    b.lathe([[r, -0.16], [R, -0.06], [R, 0.22], [r * 0.65, 0.22], [r * 0.65, 0.48], [0, 0.48]], { segments: 12 });
  });
  // Floating glowing orbital energy ring around the security tower top
  b.with({ color: look.roof, pattern: PATTERN.glow, ink: 'neon-halo' }, () => {
    b.lathe([[R + 0.04, 0.16], [R + 0.04, 0.24], [r * 0.68, 0.24]], { segments: 12 });
    b.lathe([[R + 0.09, 0.62], [R + 0.14, 0.62], [R + 0.14, 0.68], [R + 0.09, 0.68]], { segments: 14 });
  });
  const mastTop = 1.85;
  b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'staff' }, () => {
    b.lathe([[0.036, 0.48], [0.015, mastTop]], { segments: 6, capTop: true });
  });
  b.with({ color: '#ff2a85', pattern: PATTERN.glow, ink: 'beacon' }, () => ball(b, 0, mastTop + 0.045, 0, 0.055, 0.055, 8));
  return { 'tower-top': translation(0, mastTop + 0.1, 0), 'flag-mount': translation(0, mastTop + 0.1, 0), perch: translation(0, 0.5, R * 0.5) };
}

/** Observatory: a low drum and a dome with a dark observing slit. */
export function domeCap(b: MeshBuilder, r: number, look: CapLook): Sockets {
  const R = r + 0.035;
  b.with({ color: PALETTE.stoneShade, pattern: PATTERN.none, ink: 'drum' }, () =>
    b.lathe([[r, -0.08], [R + 0.03, -0.04], [R + 0.03, 0.05], [R, 0.05]], { segments: 18 }),
  );
  const dome: [number, number][] = [];
  for (let i = 0; i <= 6; i++) {
    const a = (i / 6) * (Math.PI / 2);
    dome.push([i === 6 ? 0 : R * Math.cos(a), 0.05 + R * 0.95 * Math.sin(a)]);
  }
  b.with({ color: look.roof, pattern: PATTERN.metal, ink: 'dome' }, () => b.lathe(dome, { segments: 18 }));
  // The slit: a dark band from the rim to just past the top, standing a hair proud of the dome.
  const turn = look.vary * TAU;
  b.with({ color: PALETTE.metal, pattern: PATTERN.none, ink: 'slit' }, () =>
    b.at(rotationY(turn), () => {
      for (let i = 0; i < 5; i++) {
        const a0 = (i / 5) * (Math.PI / 2) * 1.08 + 0.08, a1 = ((i + 1) / 5) * (Math.PI / 2) * 1.08 + 0.08;
        const p = (a: number, x: number): [number, number, number] => [x, 0.05 + (R * 0.95 + 0.012) * Math.sin(a), (R + 0.012) * Math.cos(a)];
        b.quad(p(a0, -0.055), p(a0, 0.055), p(a1, 0.055), p(a1, -0.055));
      }
    }),
  );
  const top = 0.05 + R * 0.95;
  return { 'tower-top': translation(0, top, 0), 'flag-mount': translation(0, top, 0), telescope: rotationY(turn) };
}

// ── square towers ──

/** A four-sided roof on a square tower: `eave` is its half-width at the foot. */
function pyramid(b: MeshBuilder, half: number, eave: number, rise: number, skirt: number): void {
  const k = Math.SQRT2;
  b.at(rotationY(Math.PI / 4), () =>
    b.lathe(
      skirt > 0
        ? [
            [half * k, 0],
            [eave * k, -0.02],
            [eave * k, 0.025],
            [half * 0.86 * k, skirt],
            [0, rise],
          ]
        : [
            [half * k, 0],
            [eave * k, -0.02],
            [eave * k, 0.025],
            [0, rise],
          ],
      { segments: 4, smooth: false },
    ),
  );
}

/** The cornice a square tower's roof sits on. */
function squareCornice(b: MeshBuilder, half: number): void {
  b.with({ color: PALETTE.stoneShade, pattern: PATTERN.none, ink: 'cornice' }, () =>
    b.boxAt([0, -0.07, 0], [half * 2 + 0.08, 0.07, half * 2 + 0.08], { skip: ['top'] }),
  );
}

/** Cyberpunk Needle Broadcast Spire: stepped titanium tiers, glowing neon crown rings, tall orbital mast. */
export function spireCap(b: MeshBuilder, half: number, look: CapLook): Sockets {
  squareCornice(b, half);
  const w1 = half * 1.62, w2 = half * 1.05;
  b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'tier1' }, () => {
    b.boxAt([0, 0, 0], [w1, 0.36, w1], { skip: ['bottom'] });
    b.boxAt([0, 0.36, 0], [w2, 0.32, w2], { skip: ['bottom'] });
  });
  // Dual glowing neon halo collars
  b.with({ color: look.roof, pattern: PATTERN.glow, ink: 'neon-crown' }, () => {
    b.boxAt([0, 0.32, 0], [w1 + 0.06, 0.055, w1 + 0.06], { skip: ['bottom', 'top'] });
    b.boxAt([0, 0.64, 0], [w2 + 0.05, 0.05, w2 + 0.05], { skip: ['bottom', 'top'] });
  });
  // Towering cyber needle broadcast mast
  const mastTop = 2.35 + look.vary * 0.45;
  b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'mast' }, () => {
    b.lathe([[0.055, 0.68], [0.036, 1.45], [0.016, mastTop]], { segments: 8, capTop: true });
    b.boxAt([0, 1.35, 0], [0.46, 0.024, 0.024]);
    b.boxAt([0, 1.72, 0], [0.024, 0.024, 0.32]);
  });
  // Blazing orbital aviation beacon at needle tip
  b.with({ color: '#ff2a55', pattern: PATTERN.glow, ink: 'beacon' }, () => ball(b, 0, mastTop + 0.04, 0, 0.06, 0.06, 8));
  return tip(mastTop + 0.12);
}

/** Corporate Megatower Crown: stepped cyber-skyline deck + twin glowing neon fins + antenna. */
export function pyramidCap(b: MeshBuilder, half: number, look: CapLook): Sockets {
  squareCornice(b, half);
  const w1 = half * 1.7;
  b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'crown' }, () => {
    b.boxAt([0, 0, 0], [w1, 0.38, w1], { skip: ['bottom'] });
    b.boxAt([0, 0.38, 0], [w1 * 0.62, 0.3, w1 * 0.62], { skip: ['bottom'] });
  });
  b.with({ color: look.roof, pattern: PATTERN.glow, ink: 'neon-crown' }, () => {
    b.boxAt([0, 0.34, 0], [w1 + 0.06, 0.055, w1 + 0.06], { skip: ['bottom', 'top'] });
    b.boxAt([0, 0.66, 0], [w1 * 0.66, 0.05, w1 * 0.66], { skip: ['bottom', 'top'] });
  });
  const mastTop = 1.65 + look.vary * 0.3;
  b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'mast' }, () => b.lathe([[0.038, 0.68], [0.016, mastTop]], { segments: 8, capTop: true }));
  b.with({ color: PALETTE.magic, pattern: PATTERN.glow, ink: 'beacon' }, () => ball(b, 0, mastTop + 0.035, 0, 0.05, 0.05, 8));
  return tip(mastTop + 0.1);
}

/** A tower cut short, or with something standing on it: a plain kerbed slab. */
export function flatCap(b: MeshBuilder, r: number, round: boolean): Sockets {
  b.with({ color: PALETTE.stoneShade, pattern: PATTERN.none, ink: 'kerb' }, () => {
    if (round) b.lathe([[r, -0.06], [r + 0.04, -0.045], [r + 0.04, 0.03], [0, 0.03]], { segments: 18 });
    else b.boxAt([0, -0.06, 0], [r * 2 + 0.08, 0.09, r * 2 + 0.08], { skip: ['bottom'] });
  });
  return tip(0.03);
}
