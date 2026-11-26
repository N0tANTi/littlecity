// The look of the page: ink, pencil, paper and the dusk grade. Owner: Look.
// Every value is live: the gallery sliders change them and the renderer
// reads them each frame.

import { defineStyle } from '@/core/style';

/** Ink lines, pencil hatching and paper grain. */
export const LOOK = defineStyle(
  'look',
  {
    /**
     * Ink line width in CSS pixels. Up close an outline (one thing in front of another) is `inkWidth`
     * and the lines inside a shape (seams, creases) are `inkWidthInner`; at the far overview every
     * line is `inkWidthFar`.
     */
    inkWidth: 1.35,
    inkWidthInner: 0.78,
    inkWidthFar: 0.85,
    /** Screen pixels per world unit at which the line reaches each width. */
    inkNearPx: 110,
    inkFarPx: 18,
    /** How strongly each kind of edge is inked (0–1). Silhouettes are depth jumps. */
    inkSilhouette: 0.95,
    inkSeam: 0.82,
    inkCrease: 0.65,
    /** Seams and creases fade to this share of their strength at the far overview. */
    inkDetailFar: 0.5,
    /** Depth jump (world units, after removing the surface's own slope) that counts as an edge. */
    inkDepth: 0.07,
    /** Crisp architectural cyber precision (minimal wobble). */
    wobble: 0.08,
    /** Re-roll the wobble twice a second (line boil). 0 or 1. Off by default. */
    boil: 0,
    /** Subtle tech shading instead of sketchy pencil hatching. */
    hatch: 0.14,
    hatchSpacing: 6.5,
    /** Pattern marks strength. */
    pencil: 0.55,
    /** Minimal film grain instead of warm paper tooth. */
    paper: 0.08,
    /** Grounding: deep urban canyon contact occlusion. */
    ground: 0.95,
    /** Sea hue retention. */
    seaKeep: 1.15,
    /** Soft shadow of the floating megacity slab. */
    slabShadow: 0.35,
    /** Lush electric neon bloom halo around glowing windows, billboards & strips. */
    halo: 0.96,
    /** Wind sway of baked geometry. */
    sway: 0.07,
  },
  {
    inkWidth: [0.6, 3, 0.05],
    inkWidthInner: [0.4, 3, 0.05],
    inkWidthFar: [0.4, 2, 0.05],
    inkSilhouette: [0, 1, 0.05],
    inkSeam: [0, 1, 0.05],
    inkCrease: [0, 1, 0.05],
    inkDetailFar: [0, 1, 0.05],
    inkDepth: [0.01, 0.3, 0.01],
    wobble: [0, 2, 0.05],
    boil: [0, 1, 1],
    hatch: [0, 1, 0.05],
    hatchSpacing: [3, 12, 0.5],
    pencil: [0, 1.5, 0.05],
    paper: [0, 2, 0.05],
    ground: [0, 1.5, 0.05],
    seaKeep: [0, 2, 0.05],
    slabShadow: [0, 0.4, 0.01],
    halo: [0, 1, 0.05],
    sway: [0, 0.3, 0.01],
  },
);

/**
 * The colour grade at the four anchors of the dusk cycle (src/render/grade.ts applies it). Per part:
 *
 *   Tint      multiplies faces turned to the light, and the bare paper
 *   Shade     multiplies faces turned away from it (dusk: warm light, cool violet shade)
 *   Lift      is added afterwards
 *   Ink       is the line colour
 *   Chroma    saturation of the drawing BEFORE the tint: above 1 pushes materials apart in hue, so
 *             a strong tint does not turn stone, path and sand into one colour
 *   Contrast  a curve on brightness before the tint: above 1 keeps pale things (stone, white trim)
 *             up and lets mid-tones (grass) drop, so monuments stand off the ground at night
 *   Sat       saturation after the tint
 *   Sea       multiplies the sea alone (night: a step darker than the land)
 *   Slope, Cast   the cast shade: how steeply the light falls (lower is longer), how dark it is
 *
 * Dusk and dawn are the values at the peak of those stretches; the grade eases between neighbours.
 */
export const GRADE = defineStyle(
  'grade',
  {
    dayTint: '#f5fbff',
    dayShade: '#8faad6',
    dayLift: '#0f1c32',
    dayInk: '#060a14',
    dayChroma: 1.15,
    dayContrast: 1.02,
    daySat: 1.12,
    daySea: 1.0,
    daySlope: 1.35,
    dayCast: 0.72,
    duskTint: '#ff8e52',
    duskShade: '#5d449e',
    duskLift: '#21091f',
    duskInk: '#0a0516',
    duskChroma: 1.38,
    duskContrast: 1.18,
    duskSat: 1.24,
    duskSea: 0.96,
    duskSlope: 0.45,
    duskCast: 0.85,
    nightTint: '#6c88cc',
    nightShade: '#36487c',
    nightLift: '#030612',
    nightInk: '#03060f',
    nightChroma: 1.24,
    nightContrast: 1.42,
    nightSat: 1.12,
    nightSea: 0.86,
    nightSlope: 1.4,
    nightCast: 0.45,
    dawnTint: '#ffcae0',
    dawnShade: '#4f7fc2',
    dawnLift: '#141e38',
    dawnInk: '#070a18',
    dawnChroma: 1.24,
    dawnContrast: 1.12,
    dawnSat: 1.16,
    dawnSea: 0.95,
    dawnSlope: 0.52,
    dawnCast: 0.72,
    /** Lit windows and lamps: electric cyan & hot magenta neon halo. */
    lamp: '#00f5ff',
    lampWarm: '#ff2a85',
    /** Stars and the cyber searchlight beam. */
    star: '#a8f9ff',
  },
  Object.fromEntries(
    ['day', 'dusk', 'night', 'dawn'].flatMap((part) => [
      [`${part}Chroma`, [0, 2, 0.01]],
      [`${part}Contrast`, [0.5, 4, 0.05]],
      [`${part}Sat`, [0, 1.5, 0.01]],
      [`${part}Sea`, [0.3, 1.2, 0.01]],
      [`${part}Slope`, [0.3, 3, 0.05]],
      [`${part}Cast`, [0, 1, 0.05]],
    ]),
  ),
);
