import { Link, useNavigate } from "react-router-dom";
import ProfileForm from "@/components/ProfileForm";
import { useAuth } from "@/contexts/AuthContext";

export default function Register() {
  const { savedProfile } = useAuth();
  const navigate = useNavigate();

  return (
    <main className="min-h-screen flex pt-16">
      <div className="hidden lg:flex lg:w-1/2 relative bg-forest">
        <img loading="lazy" src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&h=1200&fit=crop&auto=format" alt="" className="absolute inset-0 w-full h-full object-cover opacity-60" />
        <h2 className="absolute bottom-12 left-12 font-display text-4xl font-bold text-white">Start your travel story.</h2>
      </div>
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md">
          <h1 className="font-display text-3xl font-bold text-forest mb-2">{savedProfile ? "Edit your profile" : "Create a travel profile"}</h1>
          <p className="text-muted-foreground mb-6">This profile stays in this browser. Anyone using it can reopen the profile.</p>
          <ProfileForm onSave={() => navigate("/dashboard", { replace: true })} />
          {savedProfile && <Link to="/login" className="block text-center text-sm text-forest mt-6 hover:underline">Continue without editing</Link>}
        </div>
      </div>
    </main>
  );
}
