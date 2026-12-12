import { Link } from 'react-router-dom';
import { ProjectLink } from '../components/ProjectLink';
import { person } from '../content';
import type { Note } from '../data/notes';
import './benchmark.css';

export function BenchmarkPage({ note }: { note: Note }) {
  return (
    <article className="bench">
      <header>
        <p className="mono"><Link to="/about">{person.name}</Link> · <time dateTime={note.date}>{new Date(note.date).toLocaleDateString('en-GB', { dateStyle: 'long', timeZone: 'UTC' })}</time></p>
        <h1>{note.heading}</h1>
        <p className="bench-lead">{note.intro}</p>
      </header>
      <p>{note.setup}</p>
      <table>
        <caption className="mono">{note.caption}</caption>
        <thead><tr>{note.columns.map((col) => <th scope="col" key={col}>{col}</th>)}</tr></thead>
        <tbody>
          {note.rows.map(([label, ...cells]) => (
            <tr key={label + cells[0]}><th scope="row">{label}</th>{cells.map((cell, i) => <td key={note.columns[i + 1]}>{cell}</td>)}</tr>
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
        <ProjectLink slug={note.project.slug}>{note.name} case study</ProjectLink> · <Link to={note.topic}>{note.more}</Link>
      </section>
    </article>
  );
}
