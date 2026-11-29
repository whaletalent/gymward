import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HomeDemo } from "./HomeDemo";
import { WorkoutsDemo } from "./WorkoutsDemo";
import { SessionDemo } from "./SessionDemo";
import { RestDemo } from "./RestDemo";
import { SummaryDemo } from "./SummaryDemo";
import { AchievementsDemo } from "./AchievementsDemo";
import { LibraryDemo } from "./LibraryDemo";
import { SocialDemo } from "./SocialDemo";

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

  it("Session never shows XP per set", () => {
    const { container } = render(<SessionDemo />);
    expect(container.textContent).not.toMatch(/\+\s?\d+\s?XP/);
  });

  it("Summary shows the calorie estimate", () => {
    render(<SummaryDemo />);
    expect(screen.getByText(/≈ 350 kcal/)).toBeInTheDocument();
  });

  it("Achievements ends with 3 unlocked medals", () => {
    const { container } = render(<AchievementsDemo />);
    expect(container.querySelectorAll('[data-unlocked="true"]').length).toBe(3);
  });

  it("Library shows a Supino exercise", () => {
    render(<LibraryDemo />);
    expect(screen.getAllByText(/Supino/).length).toBeGreaterThan(0);
  });

  it("Social shows the friend request push and nothing weekly", () => {
    const { container } = render(<SocialDemo />);
    expect(screen.getByText("Novo pedido de amizade")).toBeInTheDocument();
    expect(screen.getByText("@marina quer treinar com você.")).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/seman/i);
  });
});

describe("Rest demo start step (default motion)", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("opens on the countdown by default and on the PR toast with startAt", () => {
    const a = render(<RestDemo />);
    expect(screen.queryByText("Novo recorde!")).toBeNull();
    a.unmount();
    render(<RestDemo startAt="prToast" />);
    expect(screen.getByText("Novo recorde!")).toBeInTheDocument();
  });
});

