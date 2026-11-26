// Cyberpunk ships are flying hover-cruisers with no wooden sails.
import type { Mat4 } from '@/core/mat4';
import { definePart } from '@/gen/api';
import type { SailDef } from './rig';

export function lateenFrame(sail: SailDef): Mat4 {
  const f = sail.yardFore!, a = sail.yardAft!;
  const dz = f[2] - a[2], dy = f[1] - a[1];
  const len = Math.hypot(dz, dy) || 1;
  const zy = dy / len, zz = dz / len;
  return [1, 0, 0, 0, 0, zz, -zy, 0, 0, zy, zz, 0, 0, 0, 0, 1];
}

export default definePart({
  actor: 'ship-sail',
  build(_item, ctx) {
    return { mesh: ctx.mesh().build(), animated: true };
  },
});
