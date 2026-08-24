import { Link } from 'react-router-dom';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section className="page">
      <h1>Projects</h1>
      <div className="project-grid">
        {projects.map((project) => (
          <Link to={`/projects/${project.id}`} key={project.id} className="project-card">
            <h2>{project.title}</h2>
            <p className="tech">{project.tech}</p>
            <p>{project.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
