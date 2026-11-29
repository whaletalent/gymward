import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from "react";
import { motion } from "motion/react";
import { EASE_OUT, useReducedMotionPref } from "../lib/motion";
import {
  WaitlistError,
  isValidEmail,
  joinWaitlist,
  normalizeEmail,
} from "../lib/waitlist";
import { useI18n } from "../i18n/I18n";

type Status = "idle" | "sending" | "success" | "error";

export function Waitlist() {
  const { t } = useI18n();
  const c = t.waitlist;
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [invalid, setInvalid] = useState(false);
  const inFlight = useRef(false);
  const reduced = useReducedMotionPref();
  const okRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "success") okRef.current?.focus();
  }, [status]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (inFlight.current) return;
    if (!isValidEmail(email)) {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    inFlight.current = true;
    setStatus("sending");
    try {
      await joinWaitlist(normalizeEmail(email), "landing");
      setStatus("success");
    } catch (err) {
      if (err instanceof WaitlistError && err.kind === "invalid")
        setInvalid(true);
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  }

  const sending = status === "sending";

  return (
    <section id="lista" className="waitlist">
      <div className="waitlist__glow" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="wrap waitlist__inner">
        <h2 className="waitlist__title" data-reveal>
          {c.titleLine1} <br />
          <span>{c.titleLine2}</span>
        </h2>
        <p
          className="waitlist__sub"
          data-reveal
          style={{ "--d": "80ms" } as CSSProperties}
        >
          {c.sub}
        </p>

        <div
          className="waitlist__slot"
          data-reveal
          style={{ "--d": "140ms" } as CSSProperties}
        >
          {status === "success" ? (
            <motion.div
              ref={okRef}
              tabIndex={-1}
              className="waitlist__ok"
              initial={reduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
            >
              {c.success}
            </motion.div>
          ) : (
            <form className="waitlist__form" onSubmit={onSubmit} noValidate>
              <label htmlFor="waitlist-email" className="sr-only">
                {c.emailLabel}
              </label>
              <div className="waitlist__row">
                <input
                  id="waitlist-email"
                  className="waitlist__input"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder={c.placeholder}
                  value={email}
                  aria-invalid={invalid}
                  aria-describedby="waitlist-msg"
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setInvalid(false);
                    setStatus((s) => (s === "error" ? "idle" : s));
                  }}
                />
                <button
                  className="waitlist__btn"
                  type="submit"
                  disabled={sending}
                >
                  {sending ? (
                    <span className="waitlist__spinner" aria-hidden="true" />
                  ) : null}
                  <span>{sending ? c.sending : c.submit}</span>
                </button>
              </div>
            </form>
          )}
        </div>

        <p
          id="waitlist-msg"
          className={status === "success" ? "sr-only" : "waitlist__msg"}
          role="status"
          aria-live="polite"
        >
          {status === "success"
            ? c.success
            : invalid
              ? c.invalid
              : status === "error"
                ? c.error
                : ""}
        </p>
      </div>
    </section>
  );
}
