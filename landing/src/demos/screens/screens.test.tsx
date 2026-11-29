import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HomeDemo } from "./HomeDemo";
import { WorkoutsDemo } from "./WorkoutsDemo";
import { SessionDemo } from "./SessionDemo";
import { RestDemo } from "./RestDemo";

function stubReducedMotion() {
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      matches: query.includes("prefers-reduced-motion: reduce"),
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

describe("demo screens (reduced motion → final state)", () => {
  beforeEach(stubReducedMotion);
  afterEach(() => vi.unstubAllGlobals());

  it("Home shows the next workout (Treino B)", () => {
    render(<HomeDemo />);
    expect(screen.getAllByText(/Treino B/).length).toBeGreaterThan(0);
    expect(screen.getByText("317 / 561 XP")).toBeInTheDocument();
  });

  it("Workouts lists Pernas and invents no next marker", () => {
    const { container } = render(<WorkoutsDemo />);
    expect(screen.getAllByText(/Pernas/).length).toBeGreaterThan(0);
    expect(container.textContent).not.toMatch(/próximo/i);
  });

  it("Session shows Supino Reto and no XP", () => {
    const { container } = render(<SessionDemo />);
    expect(screen.getAllByText(/Supino Reto/).length).toBeGreaterThan(0);
    expect(container.textContent).not.toMatch(/XP/);
  });

  it("Rest shows the PR toast", () => {
    render(<RestDemo />);
    expect(screen.getByText("Novo recorde!")).toBeInTheDocument();
    expect(screen.getByText("0:52")).toBeInTheDocument();
    expect(screen.getByText("Supino Inclinado com Halteres")).toBeInTheDocument();
  });
});
