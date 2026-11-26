// Cyberpunk flying spinners have no sails.
import { definePart } from '@/gen/api';

export default definePart({
  actor: 'boat-sail',
  build(_item, ctx) {
    return { mesh: ctx.mesh().build(), animated: true };
  },
});
