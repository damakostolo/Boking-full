import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";

export function NotFoundPage() {
  return (
    <section className="container-shell py-16">
      <div className="card-surface mx-auto max-w-lg p-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-700">404</p>
        <h1 className="mt-3 text-3xl font-bold text-ink-900">Page not found</h1>
        <p className="mt-2 text-sm text-ink-600">The page you are looking for does not exist.</p>
        <Link to="/" className="mt-6 inline-flex">
          <Button>Back to homepage</Button>
        </Link>
      </div>
    </section>
  );
}