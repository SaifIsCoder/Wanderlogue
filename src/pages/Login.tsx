import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

export default function Login() {
  const { login, savedProfile } = useAuth();
  const navigate = useNavigate();

  return (
    <main className="min-h-screen flex pt-16">
      <div className="hidden lg:flex lg:w-1/2 relative bg-forest">
        <img loading="lazy" src="https://images.unsplash.com/photo-1501854140801-50d01698950b?w=900&h=1200&fit=crop&auto=format" alt="" className="absolute inset-0 w-full h-full object-cover opacity-70" />
      </div>
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md">
          <h1 className="font-display text-3xl font-bold text-forest mb-2">Welcome back</h1>
          {savedProfile ? (
            <>
              <p className="text-muted-foreground mb-6">Open your travel profile on this browser.</p>
              <button
                onClick={() => { login(); navigate("/dashboard", { replace: true }); }}
                className="w-full py-3 bg-forest text-sand rounded-xl font-semibold hover:bg-forest-light"
              >
                Continue as {savedProfile.name}
              </button>
            </>
          ) : (
            <>
              <p className="text-muted-foreground mb-6">There’s no travel profile saved in this browser yet.</p>
              <Link to="/register" className="block text-center py-3 bg-forest text-sand rounded-xl font-semibold hover:bg-forest-light">Create a profile</Link>
            </>
          )}
          <Link to="/explore" className="block text-center text-sm text-forest mt-6 hover:underline">Browse journals</Link>
          {import.meta.env.DEV && <Link to="/admin/login" className="block text-center text-xs text-muted-foreground mt-4 hover:underline">Admin preview</Link>}
        </div>
      </div>
    </main>
  );
}
