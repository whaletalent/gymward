// Mounts a demo only when it comes within 600 px of the viewport. Until then (and while the chunk
// loads) a same-size placeholder holds the phone's box, so nothing shifts.
import {
  Suspense,
  lazy,
  useEffect,
  useRef,
  useState,
  type ComponentType,
} from "react";

export type DemoModule = { default: ComponentType };

// Phone device ratio from PhoneFrame: (390 + 24) / (844 + 24).
export const PHONE_RATIO = "414 / 868";

export function PhonePlaceholder() {
  return <div className="phone-slot" aria-hidden="true" />;
}

export function LazyDemo({ load }: { load: () => Promise<DemoModule> }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [Demo] = useState(() => lazy(load));

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className="phone-box">
      {near ? (
        <Suspense fallback={<PhonePlaceholder />}>
          <Demo />
        </Suspense>
      ) : (
        <PhonePlaceholder />
      )}
    </div>
  );
}
