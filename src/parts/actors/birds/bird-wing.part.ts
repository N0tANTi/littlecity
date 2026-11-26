// Cyberpunk flying spinners and shuttles use fixed thruster wings (no flapping bird wings).
import { definePart } from '@/gen/api';

export default definePart({
  actor: 'bird-wing',
  build(_item, ctx) {
    return { mesh: ctx.mesh().build(), animated: true };
  },
});
