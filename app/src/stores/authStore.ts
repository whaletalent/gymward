import { create } from "zustand";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "../services/supabase";
import { registerForPush, unregisterPush } from "../services/pushService";
import { Profile } from "../types";
import i18n from "../i18n";

/**
 * Translated message for a failed sign-in/sign-up. Supabase auth errors come in English with a
 * stable `code`; known codes get their own message, everything else a generic one.
 */
export function authErrorMessage(
  e: unknown,
  action: "login" | "register",
): string {
  const err = e as { code?: unknown; message?: unknown; name?: unknown } | null;
  const code = typeof err?.code === "string" ? err.code : "";
  const msg = typeof err?.message === "string" ? err.message : "";
  if (
    e instanceof TypeError ||
    err?.name === "AuthRetryableFetchError" ||
    /network|fetch|timeout/i.test(msg)
  )
    return i18n.t("common:errors.offline");
  if (code === "invalid_credentials" || /invalid login credentials/i.test(msg))
    return i18n.t("auth:errors.invalidCredentials");
  if (code === "email_not_confirmed")
    return i18n.t("auth:errors.emailNotConfirmed");
  if (
    code === "user_already_exists" ||
    code === "email_exists" ||
    /already registered/i.test(msg)
  )
    return i18n.t("auth:errors.emailTaken");
  if (code === "weak_password" || /password should be/i.test(msg))
    return i18n.t("auth:errors.weakPassword");
  if (code === "email_address_invalid" || code === "validation_failed")
    return i18n.t("auth:errors.invalidEmail");
  if (
    code === "over_request_rate_limit" ||
    code === "over_email_send_rate_limit"
  )
    return i18n.t("auth:errors.rateLimit");
  // The signup trigger failing on a duplicate username surfaces as a generic database error.
  if (action === "register" && /database error|duplicate|unique/i.test(msg))
    return i18n.t("auth:errors.usernameTaken");
  return i18n.t(
    action === "login"
      ? "auth:errors.loginFailed"
      : "auth:errors.registerFailed",
  );
}

interface AuthState {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  login: (email: string, password: string) => Promise<void>;
  register: (
    email: string,
    password: string,
    name: string,
    username?: string,
  ) => Promise<void>;
  logout: () => Promise<void>;
  bootstrap: () => Promise<void>;
  setAvatarUrl: (url: string) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  user: null,
  profile: null,
  isLoading: true,
  isAuthenticated: false,

  login: async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
  },

  register: async (email, password, name, username) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          ...(username ? { username: username.toLowerCase() } : {}),
        },
      },
    });
    if (error) throw error;
  },

  logout: async () => {
    await unregisterPush();
    await supabase.auth.signOut();
  },

  setAvatarUrl: (url) =>
    set((state) =>
      state.profile ? { profile: { ...state.profile, avatarUrl: url } } : {},
    ),

  bootstrap: async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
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
      session: null,
      user: null,
      profile: null,
      isAuthenticated: false,
    });
    return;
  }

  const { data: row, error } = await supabase
    .from("profiles")
    .select("id, name, avatar_url")
    .eq("id", session.user.id)
    .maybeSingle();

  // Sessão órfã: JWT válido mas usuário não existe mais (ex: db reset).
  // Limpa o storage local pra forçar novo cadastro/login.
  if (!row && !error) {
    await supabase.auth.signOut();
    useAuthStore.setState({
      session: null,
      user: null,
      profile: null,
      isAuthenticated: false,
    });
    return;
  }

  useAuthStore.setState({
    session,
    user: session.user,
    profile: row
      ? { id: row.id, name: row.name, avatarUrl: row.avatar_url }
      : null,
    isAuthenticated: true,
  });
  // Push of friend requests: fire and forget (no-op in Expo Go).
  registerForPush();
}
