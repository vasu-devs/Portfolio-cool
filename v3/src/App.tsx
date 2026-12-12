import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useMatch } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { bySlug } from './data/work';
import { topics, topicFor } from './data/expertise';
import { notes, noteFor } from './data/notes';
import { projectPath } from './lib/metadata';
import { updatePageHead } from './lib/page-head';
import { Nav } from './components/Nav';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { WorkPage } from './pages/Work';
import { ProjectOverlay } from './components/ProjectOverlay';
import { AboutPage } from './pages/About';
import { ExpertisePage } from './pages/Expertise';
import { BenchmarkPage } from './pages/Benchmark';
import { NotFound } from './pages/NotFound';
import { GateLab } from './pages/GateLab';
import { lenis, useSmooth } from './lib/smooth';
import { stopSwarm, swarmPage } from './lib/swarm';
import { opening } from './lib/opening';
import { nextTabMood, startTabMoods } from './lib/tab-mood';
import { startSound } from './lib/sound';
import { startTraffic } from './lib/traffic';
import { ScrollDot } from './components/ScrollDot';

const titleFor = (path: string) =>
  path === '/' ? 'Home' : path === '/projects' ? 'Projects' : path === '/about' ? 'About' :
    noteFor(path)?.name ?? topicFor(path)?.heading ?? 'Vasu-Devs';

export default function App() {
  useSmooth();
  const { pathname, search, state } = useLocation();
  const match = useMatch('/projects/:slug');
  const oldWork = useMatch('/work/:slug');
  const project = bySlug(match?.params.slug ?? '');
  const legacy = bySlug(oldWork?.params.slug ?? new URLSearchParams(search).get('p') ?? '');
  const path = pathname.replace(/\/+$/, '') || '/';
  // Opening or paging through a case study must not reset the underlying filters or scroll position.
  const from = state?.background;
  const background = project ? (from === '/' || from === '/about' || noteFor(from) || topicFor(from) ? from : '/projects') : path;
  const [shown, setShown] = useState<string>(background);
  const shownPath = useRef<string>(background);
  useEffect(() => updatePageHead(project ?? path), [project, path]);
  const curtain = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  // Route changes play a curtain that names the destination, swap the page underneath, then lift.
  useEffect(() => {
    if (background === shownPath.current) return;
    const swap = () => {
      stopSwarm(); // the old page is leaving: its run ends here
      nextTabMood();
      shownPath.current = background;
      setShown(background);
      lenis?.scrollTo(0, { immediate: true });
      window.scrollTo(0, 0);
      // Under the curtain: on a swarm visit the new page is blanked now, and the cursors start as the curtain clears.
      requestAnimationFrame(() => { ScrollTrigger.refresh(); swarmPage(background, 750); });
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return swap();
    label.current!.textContent = titleFor(background);
    const tl = gsap.timeline();
    tl.set(curtain.current, { yPercent: 100, autoAlpha: 1 })
      .to(curtain.current, { yPercent: 0, duration: 0.55, ease: 'expo.inOut' })
      .add(swap)
      .to(curtain.current, { yPercent: -100, duration: 0.7, ease: 'expo.inOut', delay: 0.12 });
    return () => { tl.progress(1); };
  }, [background]);

  useEffect(() => swarmPage(shownPath.current), []); // the router's path (without the base path)

  // Opening: the curtain starts down (before first paint), shows the name once Tanker has loaded (it comes from a
  // CDN, so it can arrive late; never show the name in a fallback font), then lifts off the finished site.
  useLayoutEffect(() => {
    if (!opening) return;
    gsap.set(curtain.current, { yPercent: 0, autoAlpha: 1 });
    let lift: gsap.core.Tween | undefined;
    const show = (hasFont = false) => {
      if (lift) return;
      label.current!.textContent = hasFont ? 'Vasu-Devs' : '';
      lift = gsap.to(curtain.current, { yPercent: -100, duration: 0.7, ease: 'expo.inOut', delay: hasFont ? 0.55 : 0 });
    };
    const timeout = window.setTimeout(() => show(), 1200);
    void document.fonts.load('400 1em Tanker').then((faces) => show(faces.length > 0), () => show());
    return () => { clearTimeout(timeout); show(); lift!.progress(1); };
  }, []);

  useEffect(startTabMoods, []);
  useEffect(startSound, []);
  useEffect(startTraffic, []); // visitor counter: one view per load, a check-in every 30 s on any page

  return (
    <>
      {legacy && !match && <Navigate to={projectPath(legacy.slug)} state={{ background }} replace />}
      <Nav />
      <div className="curtain" ref={curtain} aria-hidden="true" data-swarm-skip><span ref={label} /></div>
      <main inert={!!project}>
        <Routes location={shown}>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<WorkPage />} />
          <Route path="/about" element={<AboutPage />} />
          {topics.map((topic) => <Route key={topic.path} path={topic.path} element={<ExpertisePage topic={topic} />} />)}
          {/* Old /work links keep working. */}
          <Route path="/work" element={<Navigate to="/projects" replace />} />
          <Route path="/lab/gate" element={<GateLab />} />
          {notes.map((note) => <Route key={note.path} path={note.path} element={<BenchmarkPage note={note} />} />)}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <ProjectOverlay project={project} background={background} />
      <ScrollDot />
    </>
  );
}
