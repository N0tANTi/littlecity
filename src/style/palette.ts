// Cyberpunk Megacity Palette (Neo-Kowloon / Night City 2099)
// Deep obsidian-steel architecture punctuated by electric cyan, hot magenta, cyber amber & holo violet.

import { defineStyle } from '@/core/style';
import type { StructureKind } from '@/core/kinds';

export const PALETTE = defineStyle('palette', {
  ink: '#050812',
  paper: '#0a1124',
  // Crisp high-contrast silver-steel cyber-deck so dark obsidian skyscrapers & glowing citizens pop vividly!
  grass: '#4c628a',
  grassSide: '#2c3d5e',
  grassHigh: '#657fab',
  dirt: '#2d3b59',
  dirtDark: '#182136',
  sand: '#566d94',
  rock: '#354666',
  path: '#5d749c',
  plaza: '#7088b3',
  garden: '#1c4d59',
  // Deep 3D cyber-void abyss beneath the elevated floating megastructure platform
  sea: '#070e1c',
  seaDeep: '#040812',
  seaSide: '#060c18',
  foam: '#00f5ff',
  shallow: '#0d2e47',
  stone: '#252f47',
  stoneShade: '#192033',
  wood: '#2e3a52',
  white: '#dff2ff',
  glass: '#143c61',
  leaf: '#00e0b8',
  leafDark: '#0b636b',
  bush: '#00b8a4',
  trunk: '#212b40',
  brick: '#382645',
  redDark: '#b8155a',
  red: '#ff2a85',
  yellow: '#ffb800',
  pink: '#ff47c2',
  metal: '#141b29',
  marble: '#323f5e',
  magic: '#00f5ff',
});

/** Block.color indexes one of these, depending on KINDS[kind].ramp. Eight entries each. */
export const RAMPS = defineStyle('ramps', {
  // Bold dark cyberpunk skyscraper curtain-wall & titanium facades
  wall: ['#222c42', '#2c2347', '#1a3247', '#36233f', '#1b2538', '#2e3b54', '#262d3f', '#1d3645'],
  // Corporate megatower & spire alloys
  stone: ['#2a344c', '#20283d', '#333f5c', '#262e45', '#1c2336', '#384663', '#28334a', '#1e293d'],
  // Industrial cyber-harbor steel decking
  wood: ['#242b3d', '#1d2436', '#2c354a', '#192030', '#262f42', '#303a52', '#212838', '#181e2e'],
  // Electric neon rooftop/cap accent ramp: magenta, cyan, amber, violet, mint
  roof: ['#ff2a85', '#00f5ff', '#ffb800', '#b44cff', '#00e6a8'],
});

const FLAT: Partial<Record<StructureKind, keyof typeof PALETTE>> = {
  lighthouse: 'stone',
  windmill: 'stone',
  tree: 'leaf',
  fountain: 'magic',
  stall: 'red',
  fence: 'metal',
  path: 'path',
  plaza: 'plaza',
  garden: 'garden',
};
const RAMP_OF: Partial<Record<StructureKind, 'wall' | 'stone' | 'wood'>> = {
  house: 'wall',
  tower: 'stone',
  arch: 'stone',
  marble: 'stone',
  pillar: 'stone',
  stairs: 'stone',
  wall: 'stone',
  dock: 'wood',
};

/** The base colour of a structure kind for a palette index. */
export function rampColor(kind: StructureKind, index: number): string {
  const ramp = RAMP_OF[kind];
  if (ramp) {
    const colors = RAMPS[ramp];
    return colors[((index % colors.length) + colors.length) % colors.length]!;
  }
  return PALETTE[FLAT[kind] ?? 'stone'];
}
