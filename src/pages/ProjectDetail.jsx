import { useParams, Link } from 'react-router-dom';
import { projects } from '../data/projects';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === Number(id));

  if (!project) {
    return (
      <section className="page">
        <h1>Project not found</h1>
        <p>There's no project with that ID.</p>
        <Link to="/projects" className="button">Back to Projects</Link>
      </section>
    );
  }

  return (
    <section className="page">
      <Link to="/projects" className="back-link">&larr; Back to Projects</Link>
      <h1>{project.title}</h1>
      <p className="tech">{project.tech}</p>
      <p>{project.description}</p>
      {project.link && (
        <a href={project.link} target="_blank" rel="noreferrer" className="button">
          View project
        </a>
      )}
    </section>
  );
}
