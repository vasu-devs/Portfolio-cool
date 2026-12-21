import { useState } from 'react';
import { Link } from 'react-router-dom';
import { featuredWork, GROUPS, shownWork, work, type Group } from '../data/work';
import { diagrams } from '../data/diagrams';
import { allWork } from '../lib/markdown';
import { Pipeline } from '../components/Pipeline';
import { ProjectLink } from '../components/ProjectLink';

// Selected projects as big colour tiles, then the shortlist (data/work.ts INDEX) as an index; View more lists them all.
// Every project opens the overlay.
export function WorkPage() {
  const [group, setGroup] = useState<Group | 'all'>('all');
  const [more, setMore] = useState(false);
  const base = more ? allWork : shownWork;
  const listed = allWork.filter((w) => group === 'all' || w.group === group);
  return (
    <section className="pj">
      <header className="pj-head">
        <h1>Projects<sup className="mono">{work.length}</sup></h1>
        <p>Explore my work in <Link to="/expertise/voice-ai">voice AI</Link>, <Link to="/expertise/rag">document search (RAG)</Link> and <Link to="/expertise/browser-automation">browser automation</Link>, or browse the full <a href="/2026">2026 journal</a>.</p>
      </header>

      <div className="pj-tiles">
        {featuredWork.map((w, i) => (
          <ProjectLink key={w.slug} slug={w.slug} className={`pj-tile${i < 2 ? ' is-big' : ''}`} style={{ ['--field' as string]: w.color }}>
            <span className="mono">{String(i + 1).padStart(2, '0')} · {w.domains.slice(0, 2).join(' · ')}</span>
            <h2>{w.title}</h2>
            {i < 2 && <p>{w.summary}</p>}
            {w.diagram && <div className="pj-diagram"><Pipeline id={`pj-${w.slug}`} d={diagrams[w.diagram]} caption={false} /></div>}
            {w.facts && <p className="pj-fact"><b>{w.facts[0].value}</b> {w.facts[0].label}</p>}
          </ProjectLink>
        ))}
      </div>

      <div className="pj-bar">
        <h2>{more ? 'Everything' : 'Shortlist'}</h2>
        <div className="pj-filters" role="tablist" aria-label="Filter projects">
          {[{ id: 'all' as const, label: 'All' }, ...GROUPS].map((g) => (
            <button key={g.id} role="tab" aria-selected={group === g.id} onClick={() => setGroup(g.id)}>
              {g.label}<span>{base.filter((w) => g.id === 'all' || w.group === g.id).length}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="pj-index">
        <div className="pj-row pj-row--head mono"><span>№</span><span>Project</span><span>Domain</span><span>Built with</span><span>Status</span></div>
        {listed.map((w, i) => (
          <ProjectLink key={w.slug} slug={w.slug} className="pj-row" style={{ display: more || w.shown ? undefined : 'none', ['--field' as string]: w.color }}>
            <span className="mono">{String(i + 1).padStart(2, '0')}</span>
            <span className="pj-title">{w.title}</span>
            <span className="mono pj-dim">{w.domains.slice(0, 2).join(' · ')}</span>
            <span className="mono pj-dim">{w.skills.slice(0, 3).join(', ')}</span>
            <span className="mono">{w.status}</span>
          </ProjectLink>
        ))}
      </div>
      <button type="button" className="btn pj-viewmore" onClick={() => setMore(!more)}>
        {more ? 'Show the shortlist' : `View all ${work.length} projects`}
      </button>
    </section>
  );
}
