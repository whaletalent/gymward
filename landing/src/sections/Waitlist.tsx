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

type Status = "idle" | "sending" | "success" | "error";

export function Waitlist() {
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
          Bora <br />
          <span>treinar?</span>
        </h2>
        <p
          className="waitlist__sub"
          data-reveal
          style={{ "--d": "80ms" } as CSSProperties}
        >
          O Gymward ainda não está nas lojas. Entre na lista e seja dos
          primeiros a montar o treino A e fazer a primeira série. Seu Level 1
          está esperando.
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
              Pronto! Você está na lista.
            </motion.div>
          ) : (
            <form className="waitlist__form" onSubmit={onSubmit} noValidate>
              <label htmlFor="waitlist-email" className="sr-only">
                Seu e-mail
              </label>
              <div className="waitlist__row">
                <input
                  id="waitlist-email"
                  className="waitlist__input"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="seu@email.com"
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
                  <span>{sending ? "Enviando" : "Entrar na lista"}</span>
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
            ? "Pronto! Você está na lista."
            : invalid
              ? "Confere o e-mail?"
              : status === "error"
                ? "Não deu certo agora. Tenta de novo?"
                : ""}
        </p>
      </div>
    </section>
  );
}
