// Cyberpunk flying corvettes have no oars.
import { definePart } from '@/gen/api';

export default definePart({
  actor: 'ship-oars',
  build(_item, ctx) {
    return { mesh: ctx.mesh().build(), animated: true };
  },
});
