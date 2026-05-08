import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="not-found-page">
      <div className="big-404">404</div>
      <h2>Page Not Found</h2>
      <p>Looks like this recipe doesn't exist yet.</p>
      <Link to="/" className="btn-primary btn" style={{ padding: "13px 32px", fontSize: "1rem" }}>
        ← Back to Recipes
      </Link>
    </div>
  );
}

export default NotFound;