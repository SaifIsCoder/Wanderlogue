import { Link } from "react-router-dom";
import { Compass } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-forest text-sand-light">
      <div className="container mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <Link to="/" className="inline-flex items-center gap-2 font-display text-2xl font-bold text-sand">
            <Compass className="w-6 h-6" /> Wanderlogue
          </Link>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3 text-sand-light/90 text-sm">
            <Link to="/explore" className="hover:underline">Travel journals</Link>
            <Link to="/destinations" className="hover:underline">Destinations</Link>
            <Link to="/about" className="hover:underline">About us</Link>
            <Link to="/contact" className="hover:underline">Contact</Link>
          </nav>
        </div>
        <p className="mt-7 pt-5 border-t border-sand/20 text-sand/80 text-xs">
          © {new Date().getFullYear()} Wanderlogue. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
