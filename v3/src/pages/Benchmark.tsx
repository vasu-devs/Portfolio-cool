import { Link } from 'react-router-dom';
import { ProjectLink } from '../components/ProjectLink';
import { person } from '../content';
import { benchmark as note } from '../data/benchmark';
import './benchmark.css';

export function BenchmarkPage() {
  return (
    <article className="bench">
      <header>
        <p className="mono"><Link to="/about">{person.name}</Link> · <time dateTime={note.date}>12 December 2026</time></p>
        <h1>{note.heading}</h1>
        <p className="bench-lead">{note.intro}</p>
      </header>
      <p>{note.setup}</p>
      <table>
        <caption className="mono">Svara · Linux CPU benchmark</caption>
        <thead><tr><th scope="col">Engine</th><th scope="col">First window<br />median</th><th scope="col">Full clip<br />p95</th><th scope="col">Word error<br />rate</th></tr></thead>
        <tbody>
          {note.rows.map((r) => (
            <tr key={r.engine}><th scope="row">{r.engine}</th><td>{r.first} ms</td><td>{r.final} ms</td><td>{r.wer}</td></tr>
          ))}
        </tbody>
      </table>
      {note.sections.map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          {s.text.map((p) => <p key={p}>{p}</p>)}
        </section>
      ))}
      <section>
        <h2>Code and data</h2>
        <ul>{note.sources.map((s) => <li key={s.url}><a href={s.url}>{s.label}</a></li>)}</ul>
        <ProjectLink slug="svara">Svara case study</ProjectLink> · <Link to="/expertise/voice-ai">More voice AI work</Link>
      </section>
    </article>
  );
}
