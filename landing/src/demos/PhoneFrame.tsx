// Android-style phone. The device is laid out at logical size (screen + 12 px bezel) and scaled with
// transform: scale() to the rendered width, so screens always draw at 390×844 logical px.
import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { StatusBar } from "./ui/StatusBar";
import "./ui/demo.css";

const BEZEL = 12;

export type PhoneFrameProps = {
  children?: ReactNode;
  screenWidth?: number;
  screenHeight?: number;
  /** Colour of the status bar glyphs (default text colour; use "var(--on-accent)" over light screens). */
  statusBarColor?: string;
  className?: string;
  style?: CSSProperties;
};

export function PhoneFrame({
  children,
  screenWidth = 390,
  screenHeight = 844,
  statusBarColor,
  className,
  style,
}: PhoneFrameProps) {
  const outer = useRef<HTMLDivElement>(null);
  const deviceW = screenWidth + BEZEL * 2;
  const deviceH = screenHeight + BEZEL * 2;
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const el = outer.current;
    if (!el) return;
    const measure = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setScale(w / deviceW);
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [deviceW]);

  return (
    <div
      ref={outer}
      className={["demo-phone", className].filter(Boolean).join(" ")}
      style={{ aspectRatio: `${deviceW} / ${deviceH}`, ...style }}
      aria-hidden="true"
    >
      <div
        className="demo-phone__device"
        style={{
          width: deviceW,
          height: deviceH,
          transform: `scale(${scale || 1})`,
          visibility: scale ? "visible" : "hidden",
        }}
      >
        <div
          className="demo-phone__screen"
          style={{ width: screenWidth, height: screenHeight }}
        >
          <div className="demo-phone__content">{children}</div>
          <StatusBar color={statusBarColor} />
          <div className="demo-phone__camera" />
        </div>
      </div>
    </div>
  );
}
