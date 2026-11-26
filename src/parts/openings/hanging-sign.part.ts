// Cyberpunk Vertical Glowing Neon Holo-Signboards!
// Tall neon sign blades projecting out from skyscraper facades into the street canyon.

import type { ShopType } from '@/core/vocab';
import { definePart } from '@/gen/api';
import { PATTERN } from '@/gen/mesh';
import { PALETTE } from '@/style/palette';

const NEON_SIGN: Record<ShopType, { body: string; accent: string }> = {
  bakery: { body: '#ffb800', accent: '#ff2a85' },
  cafe: { body: '#00f5ff', accent: '#ffffff' },
  books: { body: '#b44cff', accent: '#00f5ff' },
  flowers: { body: '#ff2a85', accent: '#00f5ff' },
  fish: { body: '#00e6a8', accent: '#00f5ff' },
  tailor: { body: '#ff47c2', accent: '#ffb800' },
  cheese: { body: '#ffb800', accent: '#00f5ff' },
  toys: { body: '#ff2a85', accent: '#ffb800' },
};

export default definePart({
  prop: 'hanging-sign',
  build(item, ctx) {
    const b = ctx.mesh();
    const shop = item.params?.shop ?? 'cafe';
    const colors = NEON_SIGN[shop] ?? NEON_SIGN.cafe;
    const cz = 0.22;
    const bh = 0.52;
    const bw = 0.18;
    const top = 0.14;
    const bot = top - bh;

    // Dark carbon-steel mounting arms into the skyscraper wall
    b.with({ color: PALETTE.metal, pattern: PATTERN.metal, ink: 'bracket' }, () => {
      b.box([-0.015, top - 0.08, 0], [0.015, top - 0.055, cz + bw * 0.45]);
      b.box([-0.015, bot + 0.055, 0], [0.015, bot + 0.08, cz + bw * 0.45]);
      // Sleek outer frame
      b.box([-0.022, bot - 0.02, cz - bw / 2 - 0.02], [0.022, top + 0.02, cz + bw / 2 + 0.02]);
    });

    // Blazing vertical neon light panel (both sides!)
    b.with({ color: colors.body, pattern: PATTERN.glow, ink: 'neon-panel' }, () => {
      b.box([-0.028, bot + 0.015, cz - bw / 2 + 0.015], [0.028, top - 0.015, cz + bw / 2 - 0.015]);
    });

    // Stylized horizontal glowing cyber-glyph bars across the sign
    b.with({ color: colors.accent, pattern: PATTERN.glow, ink: 'neon-glyph' }, () => {
      b.box([-0.033, top - 0.13, cz - bw * 0.3], [0.033, top - 0.095, cz + bw * 0.3]);
      b.box([-0.033, top - 0.26, cz - bw * 0.25], [0.033, top - 0.225, cz + bw * 0.25]);
      b.box([-0.033, top - 0.39, cz - bw * 0.32], [0.033, top - 0.355, cz + bw * 0.32]);
    });

    return { mesh: b.build(), animated: true };
  },
});
