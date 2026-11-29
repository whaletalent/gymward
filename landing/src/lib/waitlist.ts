export type WaitlistErrorKind = "invalid" | "network";

export class WaitlistError extends Error {
  kind: WaitlistErrorKind;
  constructor(kind: WaitlistErrorKind) {
    super(kind === "invalid" ? "invalid email" : "network error");
    this.name = "WaitlistError";
    this.kind = kind;
  }
}

export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

// Same rule as public.join_waitlist (SQL): <=254 chars, ^[^@\s]+@[^@\s]+\.[^@\s]+$
export function isValidEmail(raw: string): boolean {
  const email = normalizeEmail(raw);
  return email.length <= 254 && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
}

let envWarned = false;

export async function joinWaitlist(
  email: string,
  source = "landing",
): Promise<void> {
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as
    string | undefined;
  if (!url || !key) {
    if (!envWarned) {
      envWarned = true;
      console.error(
        "Waitlist: VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY must be set; the form cannot submit.",
      );
    }
    throw new WaitlistError("network");
  }
  let res: Response;
  try {
    res = await fetch(`${url}/rest/v1/rpc/join_waitlist`, {
      method: "POST",
      headers: { apikey: key, "Content-Type": "application/json" },
      body: JSON.stringify({
        p_email: normalizeEmail(email),
        p_source: source,
      }),
      // AbortSignal.timeout is missing on Safari < 16.4: send without a timeout there rather than fail.
      signal:
        typeof AbortSignal.timeout === "function"
          ? AbortSignal.timeout(12000)
          : undefined,
    });
  } catch {
    throw new WaitlistError("network");
  }
  if (res.ok) return;
  let code: unknown;
  try {
    code = ((await res.json()) as { code?: unknown }).code;
  } catch {
    /* non-JSON body */
  }
  throw new WaitlistError(code === "22023" ? "invalid" : "network");
}
