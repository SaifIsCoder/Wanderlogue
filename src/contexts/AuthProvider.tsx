import { useState, type ReactNode } from "react";
import { AuthContext, type Profile } from "./AuthContext";

const profileKey = "wanderlogue.profile.v1";

interface Session {
  profile: Profile | null;
  active: boolean;
}

function readSession(): Session {
  try {
    const stored = JSON.parse(localStorage.getItem(profileKey) || "null");
    const profile = stored?.profile;
    if (profile && ["id", "name", "username", "travelStyle"].every(key => typeof profile[key] === "string")) {
      return { profile: { ...profile, avatar: "/compass.svg" }, active: stored.active === true };
    }
  } catch {
    // Storage can be unavailable in a private browsing session.
  }
  return { profile: null, active: false };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState(readSession);
  const user = session.active ? session.profile : null;

  function save(next: Session) {
    setSession(next);
    try {
      localStorage.setItem(profileKey, JSON.stringify(next));
    } catch {
      // Continue in memory when the browser blocks storage.
    }
  }

  return (
    <AuthContext.Provider value={{
      user,
      savedProfile: session.profile,
      isAuthenticated: !!user,
      login: () => save({ ...session, active: true }),
      logout: () => save({ ...session, active: false }),
      register: (data) => save({
        profile: { ...data, id: "local", avatar: "/compass.svg" },
        active: true,
      }),
    }}>
      {children}
    </AuthContext.Provider>
  );
}
