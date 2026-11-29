import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  WaitlistError,
  isValidEmail,
  joinWaitlist,
  normalizeEmail,
} from "./waitlist";

describe("email helpers", () => {
  it("normalizes", () => {
    expect(normalizeEmail("  Ana@Gmail.COM ")).toBe("ana@gmail.com");
  });
  it("validates", () => {
    expect(isValidEmail("ana@gmail.com")).toBe(true);
    expect(isValidEmail("ana@")).toBe(false);
    expect(isValidEmail("a b@c.io")).toBe(false);
    expect(isValidEmail("x".repeat(250) + "@x.io")).toBe(false);
  });
});

describe("joinWaitlist", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_SUPABASE_URL", "https://example.supabase.co");
    vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY", "sb_publishable_test");
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("posts normalized email and resolves on 204", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 204 });
    vi.stubGlobal("fetch", fetchMock);
    await expect(joinWaitlist("  Ana@Gmail.COM ")).resolves.toBeUndefined();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(String(url)).toMatch(/\/rest\/v1\/rpc\/join_waitlist$/);
    expect(init.body).toBe('{"p_email":"ana@gmail.com","p_source":"landing"}');
    expect(init.headers.apikey).toBe("sb_publishable_test");
  });

  it("maps 22023 to invalid", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 400,
        json: async () => ({ code: "22023" }),
      }),
    );
    await expect(joinWaitlist("ana@gmail.com")).rejects.toMatchObject({
      kind: "invalid",
    });
    await expect(joinWaitlist("ana@gmail.com")).rejects.toBeInstanceOf(
      WaitlistError,
    );
  });

  it("maps thrown fetch to network", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("fail")));
    await expect(joinWaitlist("ana@gmail.com")).rejects.toMatchObject({
      kind: "network",
    });
  });

  it("maps 5xx to network", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue({ ok: false, status: 503, json: async () => ({}) }),
    );
    await expect(joinWaitlist("ana@gmail.com")).rejects.toMatchObject({
      kind: "network",
    });
  });

  it("passes an abort signal and maps a timeout abort to network", async () => {
    const fetchMock = vi
      .fn()
      .mockRejectedValue(
        new DOMException("The operation timed out.", "TimeoutError"),
      );
    vi.stubGlobal("fetch", fetchMock);
    await expect(joinWaitlist("ana@gmail.com")).rejects.toMatchObject({
      kind: "network",
    });
    expect(fetchMock.mock.calls[0][1].signal).toBeInstanceOf(AbortSignal);
  });

  it("maps AbortError to network", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new DOMException("aborted", "AbortError")),
    );
    await expect(joinWaitlist("ana@gmail.com")).rejects.toMatchObject({
      kind: "network",
    });
  });

  it("throws network without fetching when env is missing, logging once", async () => {
    vi.stubEnv("VITE_SUPABASE_URL", "");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    await expect(joinWaitlist("ana@gmail.com")).rejects.toMatchObject({
      kind: "network",
    });
    await expect(joinWaitlist("ana@gmail.com")).rejects.toMatchObject({
      kind: "network",
    });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(err).toHaveBeenCalledTimes(1);
    err.mockRestore();
  });
});
