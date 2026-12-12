import experience from '../data/experience.json' with { type: 'json' };
import { work } from '../data/work';
import { ProjectLink } from './ProjectLink';

export type Role = (typeof experience)[number];
// One accent per role, so each case study reads as its own page.
export const ROLE_COLOR: Record<number, string> = { 1: '#c6ff2e', 2: '#2bb8ff', 4: '#7c5cff' };
export const roles = experience;

/** Date ranges read with an en dash ("June 2026 – Present"); the source data uses a spaced hyphen. */
export const dateRange = (s: string) => s.replace(' - ', ' – ');

// The sheet shows five plain-English highlights per role. The full list and the long write-up stay in the data,
// which also feeds the résumé, the Markdown copy and the search pages. (withlayer.ai: no numbers, by policy.)
const SHORT: Record<number, string[]> = {
  1: [
    'Made the voice agent honest about what it knows: it never treats “couldn’t read” as “nothing there”',
    'Built a default-deny permission layer and closed cross-tenant and path-traversal holes',
    'Built the streaming speech pipeline and a per-turn latency waterfall, then tuned against it',
    'Took the native macOS app to release, with on-device speaker detection where no image leaves the Mac',
    'Built eval suites (deterministic gates, LLM-as-judge, mutation tests), and every change states what wasn’t verified',
  ],
  2: [
    'Rebuilt the AI assistant as a Python/FastAPI service and took it to production',
    'Cut time to first results from 72–122 s to under 10 s by profiling every stage',
    'Built retrieval over millions of vectors at ~15–21 ms, and cut keyword search from 10.6 s to 53 ms',
    'Took data-enrichment coverage from 0% to 99.5%',
    'Ran AWS, CI/CD and iOS releases, and owned incidents end to end, including ones I caused',
  ],
  4: [
    'Delivered a production finance platform in 18 days as the sole engineer, at full scope',
    'Built five live integrations and a profit-and-loss engine with exact, multi-currency decimal maths',
    'Made ingestion 10x faster, attribution 4,500x faster and dashboards load 95% faster',
    'Caught a six-figure double-count, and reverted my own fix when it would have erased real revenue',
    'Shipped with 85 tests and zero bug reports after handover',
  ],
};

/** A role as a case study: the summary, five highlights and the projects that came out of it. Short on purpose:
 *  a visitor said the long version "went long" and he scrolled past without noticing. */
export function ExperienceBody({ r }: { r: Role }) {
  const related = r.related_projects.map((id) => work.find((w) => w.id === id)).filter((w) => !!w);
  return (
    <>
      <header className="case-hero" style={{ ['--field' as string]: ROLE_COLOR[r.id] }}>
        <p className="mono case-back">Experience · {dateRange(r.display_date)}</p>
        <h2 className="case-title">{r.company}</h2>
        <p className="case-line"><b>{r.title}.</b> {r.summary}</p>
      </header>
      <div className="case-body">
        {r.highlights.length > 0 && <section className="case-sec"><h3>Highlights</h3><ul className="case-list">{(SHORT[r.id] ?? r.highlights).map((h) => <li key={h}>{h}</li>)}</ul></section>}
        {related.length > 0 && (
          <section className="case-sec"><h3>Projects</h3>
            <ul className="case-related">{related.map((w) => <li key={w.slug}><ProjectLink slug={w.slug}>{w.title}</ProjectLink></li>)}</ul>
          </section>
        )}
        <section className="case-sec"><h3>Stack</h3><ul className="chips">{r.skills.map((s) => <li key={s}>{s}</li>)}</ul></section>
      </div>
    </>
  );
}
