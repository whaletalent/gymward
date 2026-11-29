// Page-wide effects ported from landing v1 (main.js): scroll reveals for [data-reveal], the scroll
// progress bar, and — on fine pointers without reduced motion — the custom cursor plus spring
// parallax for [data-parallax] elements. Everything is attached on mount and removed on unmount.
import { useEffect, useLayoutEffect, useRef } from "react";

const mq = (q: string) =>
  typeof window.matchMedia === "function" && window.matchMedia(q).matches;

type Spring = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  k: number;
  d: number;
};
const spring = (k: number, d: number): Spring => ({
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  tx: 0,
  ty: 0,
  k,
  d,
});
const step = (s: Spring) => {
  s.vx = (s.vx + (s.tx - s.x) * s.k) * s.d;
  s.vy = (s.vy + (s.ty - s.y) * s.k) * s.d;
  s.x += s.vx;
  s.y += s.vy;
  return (
    Math.abs(s.vx) +
      Math.abs(s.vy) +
      Math.abs(s.tx - s.x) +
      Math.abs(s.ty - s.y) >
    0.05
  );
};

export function PageFx() {
  const bar = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);

  /* ---------- scroll reveal (hides only once the observer is ready, before first paint) ---------- */
  useLayoutEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const root = document.documentElement;
    root.classList.add("reveal-on");
    // A clip-path of inset(100%) has zero visible area, so IntersectionObserver never reports it:
    // watch the parent for clip reveals instead.
    const targets = new Map<Element, Element[]>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (targets.get(e.target) ?? []).forEach((el) =>
            el.classList.add("is-in"),
          );
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );
    document
      .querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)")
      .forEach((el) => {
        const watch =
          el.dataset.reveal === "clip" && el.parentElement
            ? el.parentElement
            : el;
        if (!targets.has(watch)) targets.set(watch, []);
        targets.get(watch)!.push(el);
        io.observe(watch);
      });
    return () => {
      io.disconnect();
      root.classList.remove("reveal-on");
    };
  }, []);

  /* ---------- scroll progress ---------- */
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    let raf = 0;
    const paint = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    paint();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  /* ---------- pointer layer: cursor + parallax (springs) ---------- */
  useEffect(() => {
    const cur = cursor.current;
    if (!cur) return;
    if (
      mq("(prefers-reduced-motion: reduce)") ||
      !mq("(hover: hover) and (pointer: fine)")
    )
      return;

    const c = spring(0.22, 0.7);
    const para = [
      ...document.querySelectorAll<HTMLElement>("[data-parallax]"),
    ].map((el) => ({
      el,
      f: parseFloat(el.dataset.parallax ?? "0"),
      s: spring(0.06, 0.82),
    }));
    let shown = false;
    let raf = 0;
    const tick = () => {
      let moving = step(c);
      cur.style.transform = `translate3d(${c.x}px, ${c.y}px, 0)`;
      for (const p of para) {
        moving = step(p.s) || moving;
        p.el.style.transform = `translate3d(${p.s.x.toFixed(2)}px, ${p.s.y.toFixed(2)}px, 0)`;
      }
      raf = moving ? requestAnimationFrame(tick) : 0; // sleep when everything has settled
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const { clientX: x, clientY: y } = e;
      if (!shown) {
        c.x = x; // first frame: no fly-in from the corner
        c.y = y;
        shown = true;
        cur.style.opacity = "1";
      }
      c.tx = x;
      c.ty = y;
      const nx = x / window.innerWidth - 0.5,
        ny = y / window.innerHeight - 0.5;
      for (const p of para) {
        p.s.tx = nx * 24 * p.f;
        p.s.ty = ny * 18 * p.f;
      }
      wake();
    };
    const onOver = (e: PointerEvent) => {
      const t = e.target as Element | null;
      cur.classList.toggle("is-big", !!t?.closest?.("a, button"));
    };
    const onLeave = () => {
      shown = false;
      cur.style.opacity = "0";
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
      para.forEach((p) => (p.el.style.transform = ""));
      cur.style.opacity = "0";
    };
  }, []);

  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <div className="cursor" ref={cursor} aria-hidden="true">
        <div className="cursor-dot" />
      </div>
    </>
  );
}
