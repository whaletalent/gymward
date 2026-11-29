import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useDemoScript } from "./useDemoScript";

type IOCallback = (entries: Partial<IntersectionObserverEntry>[]) => void;
let ioCallback: IOCallback | null = null;

class FakeIO {
  constructor(cb: IOCallback) {
    ioCallback = cb;
  }
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

function setReducedMotion(reduce: boolean) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      matches: reduce && query.includes("prefers-reduced-motion: reduce"),
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  );
}

function intersect(on: boolean) {
  act(() => {
    ioCallback?.([{ isIntersecting: on, intersectionRatio: on ? 1 : 0 }]);
  });
}

function advance(ms: number) {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
}

const STEPS = [
  { id: "a", ms: 100 },
  { id: "b", ms: 200 },
  { id: "c", ms: 100 },
] as const;

function Demo() {
  const { step, ref } = useDemoScript(STEPS);
  return (
    <div ref={ref} data-testid="demo">
      {step}
    </div>
  );
}

const current = () => screen.getByTestId("demo").textContent;

describe("useDemoScript", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    ioCallback = null;
    vi.stubGlobal("IntersectionObserver", FakeIO);
    setReducedMotion(false);
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("does not start until visible", () => {
    render(<Demo />);
    expect(current()).toBe("a");
    advance(5000);
    expect(current()).toBe("a");
  });

  it("advances by ms", () => {
    render(<Demo />);
    intersect(true);
    advance(100);
    expect(current()).toBe("b");
    advance(199);
    expect(current()).toBe("b");
    advance(1);
    expect(current()).toBe("c");
  });

  it("loops after pause", () => {
    render(<Demo />);
    intersect(true);
    advance(100); // each step schedules after its render, so advance step by step
    advance(200);
    expect(current()).toBe("c");
    advance(100);
    expect(current()).toBe("c");
    advance(1499);
    expect(current()).toBe("c");
    advance(1);
    expect(current()).toBe("a");
  });

  it("pauses when hidden", () => {
    render(<Demo />);
    intersect(true);
    advance(100);
    expect(current()).toBe("b");
    advance(50);
    intersect(false);
    advance(1000);
    expect(current()).toBe("b");
    intersect(true);
    advance(149);
    expect(current()).toBe("b");
    advance(1);
    expect(current()).toBe("c");
  });

  it("reduced motion shows last step", () => {
    setReducedMotion(true);
    render(<Demo />);
    expect(current()).toBe("c");
    intersect(true);
    advance(5000);
    expect(current()).toBe("c");
  });
});
