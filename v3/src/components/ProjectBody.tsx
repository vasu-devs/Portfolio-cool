import { Link } from 'react-router-dom';
import { person } from '../content';
import { topicForProject } from '../data/expertise';
import { notes } from '../data/notes';
import { GROUPS, linkLabel, type Work } from '../data/work';
import { Icon } from './Icon';

const LINK_ICON: Record<string, string> = { Code: 'GitHub', Watch: 'YouTube', Open: 'Link' };
import { diagrams } from '../data/diagrams';
import { Pipeline } from './Pipeline';

/** A project's full write-up: Vasu's own title and description verbatim, what he did, and the stack. */
export function ProjectBody({ w }: { w: Work }) {
  const topic = topicForProject(w.slug);
  const group = GROUPS.find((g) => g.id === w.group)!;
  return (
    <>
      <header className="case-hero" style={{ ['--field' as string]: w.color }}>
        <p className="mono case-back">{topic ? <Link to={topic.path}>{topic.heading}</Link> : group.label} · <Link rel="author" to="/about">{person.name} ({person.nickname})</Link></p>
        <h1 className={`case-title${w.title.length > 34 ? ' is-long' : ''}`}>{w.title}</h1>
        <p className="case-line">{w.summary}</p>
        <p className="mono case-status">{w.role} · {w.status}</p>
        {w.link && <div className="case-links"><a className="btn btn--ink" href={w.link} target="_blank" rel="noreferrer"><Icon k={LINK_ICON[linkLabel(w.link)]} />{linkLabel(w.link)}</a>
          {w.slug === 'justhireme' && <Link className="btn" to="/lab/gate">Try the job filter</Link>}
          {notes.filter((n) => n.project.slug === w.slug).map((n) => <Link className="btn" key={n.path} to={n.path}>{n.label}</Link>)}
        </div>}
        {w.facts && (
          <dl className="case-facts">
            {w.facts.map((f) => <div key={f.label}><dd>{f.value}</dd><dt>{f.label}</dt></div>)}
          </dl>
        )}
      </header>
      <div className="case-body" style={{ ['--field' as string]: w.color }}>
        {w.diagram && <section className="case-sec case-sec--diagram"><h3>How it works</h3><div className="case-diagram"><Pipeline id={`ov-${w.slug}`} d={diagrams[w.diagram]} /></div></section>}
        {w.paragraphs.length > 0 && <section className="case-sec"><h3>The detail</h3><div className="case-prose">{w.paragraphs.map((p) => <p key={p}>{p}</p>)}</div></section>}
        {w.did.length > 0 && <section className="case-sec"><h3>What I did</h3><ul className="case-list">{w.did.map((d) => <li key={d}>{d}</li>)}</ul></section>}
        <section className="case-sec"><h3>Stack</h3><ul className="chips">{w.skills.map((s) => <li key={s}>{s}</li>)}</ul></section>
      </div>
    </>
  );
}
