import { Link } from "react-router-dom";
import { Shield } from "lucide-react";

export default function AdminLogin() {
  return (
    <main className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
      <div className="max-w-md bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center">
        <Shield className="w-8 h-8 text-blue-400 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-white">Wanderlogue Administration</h1>
        <p className="text-gray-400 mt-2 mb-6 text-sm">Local preview with sample data. Changes only affect this session.</p>
        <Link to="/admin" className="block py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl">
          Open admin preview
        </Link>
      </div>
    </main>
  );
}
