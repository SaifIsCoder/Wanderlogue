import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-sand-light text-center">
      <div>
        <p className="mb-2 text-sm font-bold tracking-widest text-forest">404</p>
        <h1 className="mb-6 text-3xl font-bold text-forest">Page not found</h1>
        <Link to="/" className="text-forest underline underline-offset-4">Back to Wanderlogue</Link>
      </div>
    </main>
  );
}
