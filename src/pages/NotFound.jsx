import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="page not-found">
      <h1>404 — Page Not Found</h1>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/" className="button">
        Back to Home
      </Link>
    </section>
  );
}
