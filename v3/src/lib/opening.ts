import { swarmVisit } from './swarm';

/** The first load opens on the blue name card (the page curtain), which lifts off the finished site. */
export const opening = !swarmVisit && !matchMedia('(prefers-reduced-motion: reduce)').matches;

let pending = opening;
/** Extra delay for the first page's entrance, so it plays as the card lifts rather than under it. Used once. */
export function openingDelay() {
  const d = pending ? 0.75 : 0;
  pending = false;
  return d;
}
