import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="empty">
      <h1>404: page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="btn">Go to products</Link>
    </section>
  );
}
