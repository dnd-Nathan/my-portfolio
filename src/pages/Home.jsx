import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="page hero">
      <p className="eyebrow">Hi, I'm</p>
      <h1>Nathan</h1>
      <p className="lead">
        Computer Science student building software, games, and small tools
        while I learn how each piece works.
      </p>
      <Link to="/projects" className="button">
        View my projects
      </Link>
    </section>
  );
}
