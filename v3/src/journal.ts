import { MOODS } from './lib/moods';
import { moodIcon } from './lib/tab-mood';
import { play, setSound, soundReady, startSound } from './lib/sound';

startSound(true);
const toggle = document.querySelector<HTMLButtonElement>('.nav-sound')!;
const mark = document.querySelector<HTMLImageElement>('.nav-mark img')!;
const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]')!;
function sync() {
  const on = soundReady();
  toggle.hidden = false;
  toggle.classList.toggle('is-off', !on);
  toggle.setAttribute('aria-pressed', String(on));
  toggle.title = on ? 'Mute sounds' : 'Turn sounds on';
  toggle.setAttribute('aria-label', toggle.title);
}
sync();
addEventListener('sound:change', sync);
addEventListener('sound:ready', sync);
toggle.onclick = () => {
  const enable = !soundReady();
  setSound(enable);
  if (enable) dispatchEvent(new Event('journal:replay'));
};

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

// D major pentatonic. The score advances only on frames that light new stars.
const opening = [146.83, 220, 293.66, 369.99, 329.63, 440, 369.99, 493.88, 440, 587.33, 293.66];
const fields = [293.66, 369.99, 440, 329.63, 493.88, 587.33, 220];
addEventListener('journal:cue', event => {
  const { kind, n, pan } = (event as CustomEvent).detail;
  switch (kind) {
    case 'birth': if (soundReady()) play('star', { hz: opening[n % opening.length], pan }); break;
    case 'hover': play('spark', { hz: fields[n] * 1.5, pan }); break;
    case 'zone':
    case 'step': play('star', { hz: fields[n] }); break;
    case 'enter': play('touch', { hz: fields[n] }); break;
    case 'leave': play('touch', { hz: 220 }); break;
    case 'index': play('star', { hz: n ? 493.88 : 369.99 }); break;
    case 'home': play('star', { hz: 220 }); break;
    case 'zoom': play('drift', { hz: n > 0 ? 440 : 293.66 }); break;
    case 'pan': play('drift', { hz: 220 }); break;
  }
});

addEventListener('input', event => {
  if (event.isTrusted && event.target instanceof HTMLInputElement && event.target.matches('#query, #projects input'))
    play('spark', { hz: 587.33 });
});
