import { Link, NavLink, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { person } from '../content';
import { MOODS } from '../lib/moods';
import { moodIcon } from '../lib/tab-mood';
import { setSound, soundOn } from '../lib/sound';
import { lenis } from '../lib/smooth';

export function Nav() {
  const [sound, setSoundState] = useState(soundOn);
  useEffect(() => {
    const refresh = () => setSoundState(soundOn());
    addEventListener('sound:change', refresh);
    return () => removeEventListener('sound:change', refresh);
  }, []);
  const { pathname } = useLocation();
  // The mascot by the name changes mood every time the visitor clicks something clickable (never the same twice).
  // startTabMoods() has already loaded all nine small pictures, so every swap is instant.
  const [mood, setMood] = useState(0);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest?.('a, button, [role="button"], summary, label, select')) return;
      setMood((i) => (i + 1 + Math.floor(Math.random() * (MOODS.length - 1))) % MOODS.length);
    };
    addEventListener('click', onClick, true);
    return () => removeEventListener('click', onClick, true);
  }, []);
  return (
    <header className="nav">
      {/* Already home: the route doesn't change, so glide back up to the hero instead. */}
      <Link to="/" className="nav-mark" aria-label="Vasu-Devs, home" onClick={() => { if (pathname === '/') lenis ? lenis.scrollTo(0) : scrollTo({ top: 0, behavior: 'smooth' }); }}><img src={moodIcon(MOODS[mood])} alt="" width={28} height={28} /><span className="nav-name">Vasu-Devs</span></Link>
      <nav aria-label="Pages">
        <NavLink to="/projects">Projects</NavLink>
        <a href="/2026">2026</a>
        <NavLink to="/about">About</NavLink>
      </nav>
      <button className={`nav-sound${sound ? '' : ' is-off'}`} onClick={() => { setSound(!sound); setSoundState(!sound); }} aria-pressed={sound} aria-label={sound ? 'Mute sounds' : 'Turn sounds on'}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" />{sound
          ? <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          : <path d="M16 9.5l5 5m0-5l-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />}</svg>
      </button>
      <a className="nav-cta" href={person.call} target="_blank" rel="noreferrer">Book a call</a>
      {/* On a phone the same spot opens every way to reach me. The 2026 pages carry a copy (showcase/portfolio_shell.py). */}
      <button type="button" className="nav-cta nav-contact" popoverTarget="reach">Contact</button>
      <div className="reach" id="reach" popover="auto" role="dialog" aria-label="Contact">
        {/* Catches a tap outside the sheet, so it closes without pressing whatever is behind it. */}
        <button type="button" className="reach-out" popoverTarget="reach" popoverTargetAction="hide" tabIndex={-1} aria-hidden="true" />
        <strong>Let’s talk</strong>
        <p>I’m open to freelance projects and AI engineering roles.</p>
        <a href={`mailto:${person.email}`}><b>Email</b>{person.email}</a>
        <a href={person.call} target="_blank" rel="noreferrer"><b>Book a call</b>cal.com/vasu-devs</a>
        <a href={person.socials[2].url} target="_blank" rel="noreferrer"><b>LinkedIn</b>vasu-devs</a>
        <a href={person.socials[1].url} target="_blank" rel="noreferrer"><b>X</b>@vasu_devs</a>
        <button type="button" popoverTarget="reach" popoverTargetAction="hide">Close</button>
      </div>
    </header>
  );
}
