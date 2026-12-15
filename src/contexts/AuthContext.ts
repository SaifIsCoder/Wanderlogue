import { createContext, useContext } from "react";

export interface Profile {
  id: string;
  name: string;
  username: string;
  avatar: string;
  travelStyle: string;
}

interface ProfileSession {
  user: Profile | null;
  savedProfile: Profile | null;
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
  register: (data: Pick<Profile, "name" | "username" | "travelStyle">) => void;
}

export const AuthContext = createContext<ProfileSession | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
