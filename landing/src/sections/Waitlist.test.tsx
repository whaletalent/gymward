import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, screen, waitFor } from "@testing-library/react";
import { renderIn } from "../test/render";

vi.mock("../lib/waitlist", async () => {
  const actual =
    await vi.importActual<typeof import("../lib/waitlist")>("../lib/waitlist");
  return { ...actual, joinWaitlist: vi.fn() };
});
import { WaitlistError, joinWaitlist } from "../lib/waitlist";
import { Waitlist } from "./Waitlist";

const mock = vi.mocked(joinWaitlist);

function type(value: string) {
  fireEvent.change(screen.getByLabelText(/e-mail/i), { target: { value } });
}
const submit = () => screen.getByRole("button", { name: /entrar na lista/i });

describe("<Waitlist /> (pt-BR)", () => {
  beforeEach(() => {
    mock.mockReset();
  });

  it("shows inline error for invalid email and sends nothing", () => {
    renderIn("pt-BR", <Waitlist />);
    type("ana@");
    fireEvent.click(submit());
    expect(screen.getByText("Confere o e-mail?")).toBeVisible();
    expect(mock).not.toHaveBeenCalled();
  });

  it("sends once", async () => {
    mock.mockReturnValue(new Promise(() => {}));
    renderIn("pt-BR", <Waitlist />);
    type("ana@gmail.com");
    const btn = submit();
    fireEvent.click(btn);
    fireEvent.click(btn);
    fireEvent.submit(screen.getByLabelText(/e-mail/i).closest("form")!);
    expect(mock).toHaveBeenCalledTimes(1);
    expect(mock).toHaveBeenCalledWith("ana@gmail.com", "landing");
  });

  it("shows success", async () => {
    mock.mockResolvedValue(undefined);
    renderIn("pt-BR", <Waitlist />);
    const region = screen.getByRole("status");
    expect(region).toBeEmptyDOMElement();
    type("ana@gmail.com");
    fireEvent.click(submit());
    await waitFor(() =>
      expect(region).toHaveTextContent("Pronto! Você está na lista."),
    );
    expect(screen.getByRole("status")).toBe(region);
    const ok = screen
      .getAllByText("Pronto! Você está na lista.")
      .find((el) => el.getAttribute("tabindex") === "-1")!;
    // Focus moves in a passive effect, which may land just after the text commit.
    await waitFor(() => expect(ok).toHaveFocus());
    expect(screen.queryByLabelText(/e-mail/i)).toBeNull();
  });

  it("shows error and keeps email", async () => {
    mock.mockRejectedValue(new WaitlistError("network"));
    renderIn("pt-BR", <Waitlist />);
    type("ana@gmail.com");
    fireEvent.click(submit());
    expect(
      await screen.findByText("Não deu certo agora. Tenta de novo?"),
    ).toBeVisible();
    await waitFor(() => expect(submit()).toBeEnabled());
    expect(screen.getByLabelText(/e-mail/i)).toHaveValue("ana@gmail.com");
  });

  it("shows Confere o e-mail? when the server says invalid", async () => {
    mock.mockRejectedValue(new WaitlistError("invalid"));
    renderIn("pt-BR", <Waitlist />);
    type("ana@gmail.com");
    fireEvent.click(submit());
    expect(await screen.findByText("Confere o e-mail?")).toBeVisible();
    expect(screen.getByLabelText(/e-mail/i)).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  it("clears the invalid state when the input changes", () => {
    renderIn("pt-BR", <Waitlist />);
    type("ana@");
    fireEvent.click(submit());
    expect(screen.getByLabelText(/e-mail/i)).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    type("ana@g");
    expect(screen.getByLabelText(/e-mail/i)).toHaveAttribute(
      "aria-invalid",
      "false",
    );
    expect(screen.queryByText("Confere o e-mail?")).toBeNull();
  });
});

describe("<Waitlist /> (en)", () => {
  beforeEach(() => {
    mock.mockReset();
  });

  it("validates, then confirms in English", async () => {
    mock.mockResolvedValue(undefined);
    renderIn("en", <Waitlist />);
    const input = screen.getByLabelText("Your email");
    expect(input).toHaveAttribute("placeholder", "you@email.com");
    fireEvent.change(input, { target: { value: "ana@" } });
    fireEvent.click(screen.getByRole("button", { name: "Join the waitlist" }));
    expect(
      screen.getByText("That email doesn't look right. Mind checking it?"),
    ).toBeVisible();
    fireEvent.change(input, { target: { value: "ana@gmail.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Join the waitlist" }));
    await waitFor(() =>
      expect(screen.getByRole("status")).toHaveTextContent(
        "You're in! See you on the list.",
      ),
    );
  });

  it("shows the network error in English", async () => {
    mock.mockRejectedValue(new WaitlistError("network"));
    renderIn("en", <Waitlist />);
    fireEvent.change(screen.getByLabelText("Your email"), {
      target: { value: "ana@gmail.com" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Join the waitlist" }));
    expect(
      await screen.findByText("That didn't go through. Try again?"),
    ).toBeVisible();
  });
});
