// The little person (People, Stage 3): the spike's person() redrawn with
// MeshBuilder in the game's style. Pure.
//
// A person is five rigid pieces, each built round its own pivot, so the
// crowd can pose them with matrices instead of redrawing them:
//
//   body   torso, head, hair and hat. Origin at the feet, +Y up, facing +Z.
//   legL   legR   origin at the hip, hanging down −Y. L is on −X.
//   armL   armR   origin at the shoulder, hanging down −Y.
//
// They are tiny on screen (0.42 tall: about 23 pixels at playing zoom), so
// the drawing is all silhouette and flat colour: a big round head, a bean of
// a body, no face. Everything below the neck is ONE ink group and the head
// with its hair and hat is another, so the pen draws a person as two shapes
// and never as a knot of small outlines.

import { rand } from '@/core/rand';
import { compose, rotationX, scaling, translation, type Mat4Like } from '@/core/mat4';
import { MeshBuilder, PATTERN, type MeshData } from '@/gen/mesh';
import { smoothBall, smoothLathe, soft } from '@/gen/soft';
import { PALETTE } from '@/style/palette';
import { PERSON } from '@/style/people';

export type HairStyle = 'short' | 'bob' | 'bun' | 'long' | 'bald';
export type HatStyle = 'none' | 'straw' | 'cap' | 'bobble' | 'helmet';

export interface Look {
  skin: string;
  hair: string;
  top: string;
  bottom: string;
  hairStyle: HairStyle;
  hat: HatStyle;
  hatColor: string;
  /** A skirt or a long coat: the body flares to the knee and the legs show bare below it. */
  dress: boolean;
  child: boolean;
  /** Whole-figure scale: figure units to world units. PERSON.height ÷ DESIGN_HEIGHT for an average adult, PERSON.child of that for a child. */
  scale: number;
  /** Width of the body, about 1. */
  girth: number;
}

const pickOf = <T>(items: readonly T[], r: number): T => items[Math.min(items.length - 1, Math.floor(r * items.length))]!;

/** A resident's seeded look (L21): skin, hair, clothes and hat from the people palette. */
const CYBER_NEONS = ['#00f5ff', '#ff2a85', '#ffb800', '#00ffaa', '#c77dff'] as const;

export function lookOf(seed: number, child = false): Look {
  const r = (...p: (number | string)[]): number => rand(seed, 'look', ...p);
  const top = pickOf(CYBER_NEONS, r('top'));
  const bottom = '#161e30';
  const hatColor = pickOf(CYBER_NEONS, r('hat-colour'));
  return {
    skin: '#d6f4ff',
    hair: '#141b2c',
    top,
    bottom,
    hairStyle: 'short',
    hat: 'cap',
    hatColor,
    dress: r('dress') < 0.35,
    child,
    scale: ((PERSON.height * 1.18) / DESIGN_HEIGHT) * (child ? PERSON.child : 0.98 + r('size') * 0.1),
    girth: 1.0 + r('girth') * 0.15,
  };
}

/**
 * A soldier of a garrison (L36): every one of a troop wears the same tabard in the castle's colour over
 * dark hose, and the same iron helmet; only the face under it is their own.
 */
export function soldierLook(seed: number, tabard: string): Look {
  const look = lookOf(seed, false);
  return { ...look, top: tabard, bottom: PALETTE.metal, hat: 'helmet', hatColor: '#8d8e99', dress: false, hairStyle: 'short', girth: 1, scale: PERSON.height / DESIGN_HEIGHT };
}

/**
 * The figure is drawn this tall in its own units, whatever PERSON.height says: the style value scales
 * the whole figure, so its proportions hold.
 */
export const DESIGN_HEIGHT = 0.42;

/** Where the pieces join, in the figure's own units (before `scale`). */
export interface Rig {
  hipY: number;
  hipX: number;
  shoulderY: number;
  shoulderX: number;
  headY: number;
  head: number;
  leg: number;
  arm: number;
}

export function rigOf(look: Look): Rig {
  const head = PERSON.head * (look.child ? 1.12 : 1);
  return {
    hipY: 0.128,
    hipX: 0.031 * look.girth,
    shoulderY: 0.25,
    shoulderX: 0.064 * look.girth,
    headY: DESIGN_HEIGHT - PERSON.head,
    head,
    leg: 0.128,
    arm: 0.108,
  };
}

export interface PersonMeshes {
  body: MeshData;
  legL: MeshData;
  legR: MeshData;
  armL: MeshData;
  armR: MeshData;
}

/** Points of a ball's profile for `lathe`, from polar angle a0 (0 = top) to a1, bottom to top. */
function arc(radius: number, cy: number, a0: number, a1: number, steps: number): [number, number][] {
  const out: [number, number][] = [];
  for (let i = steps; i >= 0; i--) {
    const a = a0 + ((a1 - a0) * i) / steps;
    out.push([Math.max(0, radius * Math.sin(a)), cy + radius * Math.cos(a)]);
  }
  return out;
}

const SHOE = PALETTE.metal;

function leg(b: MeshBuilder, look: Look, rig: Rig): void {
  const w = 0.044 * look.girth, d = 0.05, len = rig.leg;
  b.setInk('body').setPattern(PATTERN.none);
  b.setColor(look.dress ? look.skin : look.bottom);
  b.box([-w / 2, -len + 0.03, -d / 2], [w / 2, 0, d / 2], { skip: ['top', 'bottom'] });
  // The shoe sticks out in front: at this size it is the one thing that says which way the feet point.
  b.setColor(SHOE);
  b.box([-w / 2 - 0.002, -len, -d / 2 - 0.002], [w / 2 + 0.002, -len + 0.03, d / 2 + 0.026]);
}

function arm(b: MeshBuilder, look: Look, rig: Rig): void {
  const w = 0.032, d = 0.038, len = rig.arm, hand = 0.03;
  b.setInk('body').setPattern(PATTERN.glow);
  b.setColor(look.top);
  b.box([-w / 2, -len + hand, -d / 2], [w / 2, 0.012, d / 2], { skip: ['bottom'] });
  b.setPattern(PATTERN.none).setColor(look.skin);
  b.box([-w / 2, -len + hand * 0.55, -d / 2], [w / 2, -len + hand, d / 2], { skip: ['top', 'bottom'] });
  smoothBall(b, 0, -len + hand * 0.45, 0, w * 0.62, hand * 0.5, d * 0.55, 5, 3);
}

function body(b: MeshBuilder, look: Look, rig: Rig): void {
  const g = look.girth;
  const segs = 10;
  b.setInk('body');
  // Luminous glowing cyberpunk neon cyber-coat / exosuit torso!
  b.at(scaling(g, 1, 0.85), () => {
    if (look.dress) {
      b.setPattern(PATTERN.glow).setColor(look.top);
      smoothLathe(b, [[0, 0.062], [0.084, 0.066], [0.076, 0.12], [0.058, 0.2], [0.052, 0.25], [0.032, 0.283], [0, 0.29]], { segments: segs, crease: 1.2 });
    } else {
      b.setPattern(PATTERN.none).setColor(look.bottom);
      smoothLathe(b, [[0, 0.098], [0.052, 0.102], [0.06, 0.152]], { segments: segs, crease: 1.2 });
      b.setPattern(PATTERN.glow).setColor(look.top);
      smoothLathe(b, [[0.06, 0.152], [0.06, 0.21], [0.052, 0.25], [0.032, 0.283], [0, 0.29]], { segments: segs, crease: 1.2 });
    }
  });
  // Cyber-helmet head with blazing neon VR visor!
  const r = rig.head, cy = rig.headY;
  const hs = HEAD_SEGMENTS;
  b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'head' }, () => {
    smoothBall(b, 0, cy, 0, r * 1.05, r * 1.05, r * 1.05, hs, 6);
  });
  // Glowing wrap-around cyberpunk neon visor band (+Z forward)
  b.with({ color: look.hatColor, pattern: PATTERN.glow, ink: 'visor' }, () => {
    b.box([-r * 0.92, cy - r * 0.24, r * 0.15], [r * 0.92, cy + r * 0.34, r * 1.18]);
    // Subtle glowing crown halo strip on top of helmet
    b.box([-r * 0.45, cy + r * 0.96, -r * 0.45], [r * 0.45, cy + r * 1.15, r * 0.45]);
  });
}

/** Round a head: enough sides that its outline reads round close up (fly mode), few enough for a crowd. */
const HEAD_SEGMENTS = 12;

/**
 * The five pieces of one person. `ink` namespaces the ink groups: pass the
 * person's id, so two people standing together get a line between them.
 */
export function buildPerson(look: Look, ink: number | string): PersonMeshes {
  const rig = rigOf(look);
  const piece = (draw: (b: MeshBuilder) => void): MeshData => {
    const b = new MeshBuilder({ ink });
    draw(b);
    return b.build();
  };
  return {
    body: piece((b) => body(b, look, rig)),
    legL: piece((b) => leg(b, look, rig)),
    legR: piece((b) => leg(b, look, rig)),
    armL: piece((b) => arm(b, look, rig)),
    armR: piece((b) => arm(b, look, rig)),
  };
}

/** The order of the pieces wherever they are listed (rig matrices, handles). */
export const PIECES = ['body', 'legL', 'legR', 'armL', 'armR'] as const;
export type Piece = (typeof PIECES)[number];

/** One mesh of a whole person, each piece placed by its matrix (PIECES order): for the static part. */
export function assemblePerson(meshes: PersonMeshes, matrices: readonly Mat4Like[], into: MeshBuilder): MeshBuilder {
  PIECES.forEach((p, i) => into.add(meshes[p], matrices[i]));
  return into;
}
