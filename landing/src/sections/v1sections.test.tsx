import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Hero } from "./Hero";
import { HowItWorks } from "./HowItWorks";

describe("v1 sections", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    // jsdom has no canvas: the grid effect bails out when there is no 2D context.
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("hero: holding for 1.2 s completes a rep, releasing early does not", () => {
    render(<Hero />);
    const btn = screen.getByRole("button", {
      name: /segure para fazer 1 rep/i,
    });
    expect(
      screen.getByRole("link", { name: /entrar na lista/i }),
    ).toHaveAttribute("href", "#lista");

    fireEvent.keyDown(btn, { key: " " });
    act(() => void vi.advanceTimersByTime(600));
    fireEvent.keyUp(btn, { key: " " });
    act(() => void vi.advanceTimersByTime(1000));
    expect(
      screen.getByText("Segure o botão até completar a rep"),
    ).toBeInTheDocument();

    fireEvent.keyDown(btn, { key: " " });
    act(() => void vi.advanceTimersByTime(1300));
    expect(screen.getByText("Boa! Primeira rep feita.")).toBeInTheDocument();
    expect(screen.getByText(/Rep 1 concluída/)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /segure para mais 1 rep/i }),
    ).toBeInTheDocument();
  });

  it("como: concluding all four sets shows the workout bonus", () => {
    render(<HowItWorks />);
    for (const n of [2, 3, 4])
      fireEvent.click(
        screen.getByRole("button", { name: `Concluir série ${n}` }),
      );
    expect(screen.getByText("Treino concluído!")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "De novo" }));
    expect(
      screen.getByRole("button", { name: "Concluir série 1" }),
    ).toHaveAttribute("aria-pressed", "false");
  });
});
