import { create } from "zustand";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "../services/supabase";
import { Profile } from "../types";

interface AuthState {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string, username?: string) => Promise<void>;
  logout: () => Promise<void>;
  bootstrap: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  user: null,
  profile: null,
  isLoading: true,
  isAuthenticated: false,

  login: async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  },

  register: async (email, password, name, username) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name, ...(username ? { username: username.toLowerCase() } : {}) },
      },
    });
    if (error) throw error;
  },

  logout: async () => {
    await supabase.auth.signOut();
  },

  bootstrap: async () => {
    const { data: { session } } = await supabase.auth.getSession();
    await applySession(session);

    supabase.auth.onAuthStateChange(async (_event, newSession) => {
      await applySession(newSession);
    });

    set({ isLoading: false });
  },
}));

async function applySession(session: Session | null) {
  if (!session) {
    useAuthStore.setState({
      session: null, user: null, profile: null, isAuthenticated: false,
    });
    return;
  }

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("id, name")
    .eq("id", session.user.id)
    .maybeSingle();

  // Sessão órfã: JWT válido mas usuário não existe mais (ex: db reset).
  // Limpa o storage local pra forçar novo cadastro/login.
  if (!profile && !error) {
    await supabase.auth.signOut();
    useAuthStore.setState({
      session: null, user: null, profile: null, isAuthenticated: false,
    });
    return;
  }

  useAuthStore.setState({
    session,
    user: session.user,
    profile: profile ?? null,
    isAuthenticated: true,
  });
}
