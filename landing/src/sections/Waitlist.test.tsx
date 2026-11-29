import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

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

describe("<Waitlist />", () => {
  beforeEach(() => {
    mock.mockReset();
  });

  it("shows inline error for invalid email and sends nothing", () => {
    render(<Waitlist />);
    type("ana@");
    fireEvent.click(submit());
    expect(screen.getByText("Confere o e-mail?")).toBeVisible();
    expect(mock).not.toHaveBeenCalled();
  });

  it("sends once", async () => {
    mock.mockReturnValue(new Promise(() => {}));
    render(<Waitlist />);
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
    render(<Waitlist />);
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
    expect(ok).toHaveFocus();
    expect(screen.queryByLabelText(/e-mail/i)).toBeNull();
  });

  it("shows error and keeps email", async () => {
    mock.mockRejectedValue(new WaitlistError("network"));
    render(<Waitlist />);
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
    render(<Waitlist />);
    type("ana@gmail.com");
    fireEvent.click(submit());
    expect(await screen.findByText("Confere o e-mail?")).toBeVisible();
    expect(screen.getByLabelText(/e-mail/i)).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  it("clears the invalid state when the input changes", () => {
    render(<Waitlist />);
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
