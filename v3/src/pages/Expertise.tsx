import { Link } from 'react-router-dom';
import { ProjectLink } from '../components/ProjectLink';
import { person } from '../content';
import type { Topic } from '../data/expertise';
import { notes } from '../data/notes';
import './expertise.css';

export function ExpertisePage({ topic }: { topic: Topic }) {
  return (
    <article className="expertise">
      <header>
        <p className="mono"><Link to="/about">{person.name}</Link> · AI engineer in India</p>
        <h1>{topic.heading}</h1>
        <div className="expertise-intro">
          <p>{topic.lead}</p>
          <p>{topic.approach}</p>
        </div>
      </header>
      <section className="ab-sec">
        <h2>Case studies</h2>
        <ul className="ab-oss">
          {topic.cases.map(({ project, name, detail }) => (
            <li key={project.slug}>
              <ProjectLink slug={project.slug}>
                <b>{name} <span aria-hidden="true">↗</span></b>
                <span>{detail}</span>
                <em className="mono">{project.status}</em>
              </ProjectLink>
            </li>
          ))}
        </ul>
      </section>
      <section className="ab-sec">
        <h2>{topic.question}</h2>
        <p>{topic.answer}</p>
        {notes.filter((n) => n.topic === topic.path).map((n) => <p key={n.path}><Link to={n.path}>{n.heading}</Link></p>)}
        <Link className="btn" to="/projects">All projects</Link>
      </section>
    </article>
  );
}
