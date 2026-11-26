// The big ships (catalogue L38–L42): sizes, speeds and the rhythm of a visit.
// Lengths are world units (a cell is 1 wide), times are game seconds (a day
// and night is 8 minutes), angles radians. Read by the berth fact, the rules,
// the parts and the harbour system, so they agree by construction.

import { defineStyle } from '@/core/style';

export const SHIPS = defineStyle(
  'ships',
  {
    // ── berths ──
    /** A quick sieve for berths: open water this many columns out from the quay face (the real test is the hull's fit). */
    berthWater: 2,

    // ── how many: boats come wherever they fit, up to these caps so the water never looks crowded ──
    /** Cyber hover-skiffs moored / hovering around docks. */
    rowboatsMax: 18,
    rowboatsPhone: 10,
    /** Majestic flying cyber-cruisers & aerial freighters in airspace at once. */
    shipsMax: 8,
    shipsPhone: 5,
    /** Blade Runner flying spinners cruising around the megacity perimeter. */
    sailBase: 4,
    sailPerDocks: 8,
    sailMax: 7,
    /** Frequent passing starships around the cyber beacon. */
    passLighthouse: 2.0,

    // ── the hulls: half-breadth used for keeping clear (the drawn beam is in rig.ts) ──
    galleonBeam: 1.5,
    cogBeam: 1.5,
    galleyBeam: 0.95,
    bargeBeam: 1.05,
    /** How far a ship's side lies off the quay face when it is moored. */
    alongside: 0.14,

    // ── under way ──
    /** Columns a second at full sail; a galley under oars; a barge poled. */
    sailSpeed: 1.75,
    rowSpeed: 1.4,
    poleSpeed: 0.95,
    slowing: 5,
    edgeIn: 1.2,
    heel: 0.03,
    turn: 1.35,

    // ── rapid cyberpunk air-traffic cadence ──
    firstCall: 1,
    callEvery: 2,
    galleonGapMin: 4,
    galleonGapMax: 10,
    cogGapMin: 3,
    cogGapMax: 9,
    galleyGapMin: 3,
    galleyGapMax: 9,
    galleonStay: 22,
    cogStay: 16,
    galleyStay: 18,
    sailEvery: 0.5,
    sailTime: 0.8,
    warp: 2.5,
    warpGap: 0.35,
    goodsMax: 6,

    // ── frequent horizon starship flybys ──
    passGapMin: 7,
    passGapMax: 16,
    passSpeed: 1.55,
  },
  {
    rowboatsMax: [0, 40, 1],
    rowboatsPhone: [0, 40, 1],
    shipsMax: [0, 16, 1],
    shipsPhone: [0, 16, 1],
    sailBase: [0, 4, 1],
    sailPerDocks: [4, 40, 1],
    sailMax: [0, 8, 1],
    passLighthouse: [1, 4, 0.1],
    berthWater: [2, 5, 1],
    galleonBeam: [1, 2, 0.05],
    cogBeam: [1, 2, 0.05],
    galleyBeam: [0.6, 1.4, 0.05],
    bargeBeam: [0.6, 1.4, 0.05],
    alongside: [0.02, 0.4, 0.01],
    sailSpeed: [0.3, 3, 0.05],
    rowSpeed: [0.3, 3, 0.05],
    poleSpeed: [0.1, 1.5, 0.05],
    slowing: [2, 15, 0.5],
    edgeIn: [0.5, 4, 0.1],
    heel: [0, 0.2, 0.005],
    turn: [0.2, 3, 0.05],
    firstCall: [2, 120, 1],
    callEvery: [2, 60, 1],
    galleonGapMin: [10, 600, 5],
    galleonGapMax: [10, 900, 5],
    cogGapMin: [10, 600, 5],
    cogGapMax: [10, 900, 5],
    galleyGapMin: [10, 600, 5],
    galleyGapMax: [10, 900, 5],
    galleonStay: [10, 300, 5],
    cogStay: [10, 300, 5],
    galleyStay: [10, 300, 5],
    sailEvery: [0.2, 5, 0.1],
    sailTime: [0.3, 6, 0.1],
    warp: [1, 15, 0.5],
    warpGap: [0, 1, 0.02],
    goodsMax: [0, 12, 1],
    passGapMin: [10, 600, 5],
    passGapMax: [10, 900, 5],
    passSpeed: [0.2, 3, 0.05],
  },
);
