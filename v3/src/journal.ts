import { MOODS } from './lib/moods';
import { moodIcon } from './lib/tab-mood';
import { play, setSound, soundOn, startSound } from './lib/sound';

startSound(true);
const toggle = document.querySelector<HTMLButtonElement>('.nav-sound')!;
const mark = document.querySelector<HTMLImageElement>('.nav-mark img')!;
const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]')!;
function sync() {
  const on = soundOn();
  toggle.hidden = false;
  toggle.classList.toggle('is-off', !on);
  toggle.setAttribute('aria-pressed', String(on));
  toggle.setAttribute('aria-label', on ? 'Mute sounds' : 'Turn sounds on');
}
sync();
addEventListener('sound:change', sync);
toggle.onclick = () => setSound(!soundOn());

let mood = 0;
function changeFace() {
  mood = (mood + 1 + Math.floor(Math.random() * (MOODS.length - 1))) % MOODS.length;
  mark.src = moodIcon(MOODS[mood]);
  icon.href = mark.src;
}
// Navigation replaces this document. Only swap the image for actions that stay here.
addEventListener('click', e => {
  if (!e.isTrusted || !(e.target instanceof Element)) return;
  if (e.target.closest('.nav-sound,.dock button,.filters button,.to-map,#exit,.lookup,.menu,.close')) changeFace();
}, true);
addEventListener('journal:open', () => play('year-in'));
addEventListener('journal:close', () => { changeFace(); play('year-out'); });
