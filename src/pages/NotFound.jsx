import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="not-found">
      <h1>404</h1>
      <p>Oups ! Cette page n&apos;existe pas.</p>
      <Link to="/">Retour à l&apos;accueil</Link>
    </section>
  );
}

export default NotFound;