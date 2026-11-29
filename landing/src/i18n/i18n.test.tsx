import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Header } from "../sections/Header";
import { en } from "./en";
import { ptBR } from "./pt-BR";
import { I18nProvider, formatNumber, useI18n } from "./I18n";
import {
  STORAGE_KEY,
  detectLocale,
  matchLocale,
  queryLocale,
  resolveLocale,
} from "./locale";

/** Every leaf path, with array lengths and value kinds, so both dictionaries can be compared. */
function shape(value: unknown, path = ""): string[] {
  if (typeof value === "function") return [`${path}:fn/${value.length}`];
  if (Array.isArray(value))
    return [
      `${path}:array/${value.length}`,
      ...value.flatMap((v, i) => shape(v, `${path}[${i}]`)),
    ];
  if (value && typeof value === "object")
    return Object.keys(value)
      .sort()
      .flatMap((k) =>
        shape((value as Record<string, unknown>)[k], `${path}.${k}`),
      );
  return [`${path}:${typeof value}`];
}

/** All string leaves (and function results with sample args). */
function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (typeof value === "function") {
    const args = Array.from({ length: value.length }, () => "1");
    return [String((value as (...a: string[]) => unknown)(...args))];
  }
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object")
    return Object.values(value).flatMap(strings);
  return [];
}

function setLanguages(languages: string[]) {
  vi.spyOn(navigator, "languages", "get").mockReturnValue(languages);
  vi.spyOn(navigator, "language", "get").mockReturnValue(languages[0] ?? "");
}

function Probe() {
  const { locale, t } = useI18n();
  return (
    <p data-testid="probe" data-locale={locale}>
      {t.hero.titleLabel}
    </p>
  );
}

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState(null, "", "/");
});
afterEach(() => {
  vi.restoreAllMocks();
});

describe("dictionaries", () => {
  it("en and pt-BR have exactly the same keys, array lengths and function arities", () => {
    expect(shape(ptBR)).toEqual(shape(en));
  });

  it("have no empty strings", () => {
    for (const s of [...strings(en), ...strings(ptBR)])
      expect(s.trim()).not.toBe("");
  });
});

describe("detection", () => {
  it("maps language tags", () => {
    expect(matchLocale("pt")).toBe("pt-BR");
    expect(matchLocale("pt-PT")).toBe("pt-BR");
    expect(matchLocale("PT-br")).toBe("pt-BR");
    expect(matchLocale("en-GB")).toBe("en");
    expect(matchLocale("es")).toBeNull();
    expect(matchLocale(null)).toBeNull();
  });

  it("any Portuguese browser language → pt-BR, otherwise English", () => {
    expect(detectLocale(["pt-BR", "en"])).toBe("pt-BR");
    expect(detectLocale(["en-US", "pt"])).toBe("pt-BR");
    expect(detectLocale(["pt-PT"])).toBe("pt-BR");
    expect(detectLocale(["en-US"])).toBe("en");
    expect(detectLocale(["es-ES", "fr"])).toBe("en");
    expect(detectLocale([])).toBe("en");
    expect(detectLocale(undefined)).toBe("en");
  });

  it("reads ?lang=en|pt", () => {
    expect(queryLocale("?lang=pt")).toBe("pt-BR");
    expect(queryLocale("?lang=en")).toBe("en");
    expect(queryLocale("?lang=xx")).toBeNull();
    expect(queryLocale("")).toBeNull();
  });

  it("priority: query → saved choice → browser", () => {
    setLanguages(["pt-BR"]);
    expect(resolveLocale()).toBe("pt-BR");
    localStorage.setItem(STORAGE_KEY, "en");
    expect(resolveLocale()).toBe("en");
    window.history.replaceState(null, "", "/?lang=pt");
    expect(resolveLocale()).toBe("pt-BR");
  });

  it("ignores a garbage saved value", () => {
    setLanguages(["en-US"]);
    localStorage.setItem(STORAGE_KEY, "klingon");
    expect(resolveLocale()).toBe("en");
  });
});

describe("formatNumber", () => {
  it("follows the locale", () => {
    expect(formatNumber("en", 62.5)).toBe("62.5");
    expect(formatNumber("pt-BR", 62.5)).toBe("62,5");
    expect(formatNumber("en", 4440)).toBe("4,440");
    expect(formatNumber("pt-BR", 4440)).toBe("4.440");
  });
});

describe("<I18nProvider />", () => {
  it("starts in the detected language and syncs the document", () => {
    setLanguages(["pt-BR"]);
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>,
    );
    expect(screen.getByTestId("probe")).toHaveAttribute("data-locale", "pt-BR");
    expect(document.documentElement.lang).toBe("pt-BR");
    expect(document.title).toBe(ptBR.meta.title);
  });

  it("falls back to English", () => {
    setLanguages(["de-DE"]);
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>,
    );
    expect(screen.getByTestId("probe")).toHaveTextContent(en.hero.titleLabel);
    expect(document.documentElement.lang).toBe("en");
  });

  it("header switcher changes the language, saves it and updates meta tags", () => {
    setLanguages(["en-US"]);
    const meta = document.createElement("meta");
    meta.name = "description";
    meta.content = en.meta.description;
    document.head.appendChild(meta);
    window.history.replaceState(null, "", "/?lang=en");

    render(
      <I18nProvider>
        <Header />
        <Probe />
      </I18nProvider>,
    );
    const group = screen.getByRole("group", { name: "Language" });
    const pt = screen.getByRole("button", { name: "Português (Brasil)" });
    expect(group).toContainElement(pt);
    expect(pt).toHaveAttribute("aria-pressed", "false");
    expect(
      screen.getByRole("link", { name: "Join the waitlist" }),
    ).toBeVisible();

    act(() => fireEvent.click(pt));

    expect(pt).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("link", { name: "Entrar na lista" })).toBeVisible();
    expect(screen.getByTestId("probe")).toHaveTextContent(ptBR.hero.titleLabel);
    expect(localStorage.getItem(STORAGE_KEY)).toBe("pt-BR");
    expect(document.documentElement.lang).toBe("pt-BR");
    expect(document.title).toBe(ptBR.meta.title);
    expect(meta.content).toBe(ptBR.meta.description);
    // A manual pick drops ?lang= so a reload keeps it.
    expect(window.location.search).toBe("");
    meta.remove();
  });

  it("a saved choice survives a remount", () => {
    setLanguages(["pt-BR"]);
    const first = render(
      <I18nProvider>
        <Header />
      </I18nProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "English" }));
    first.unmount();
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>,
    );
    expect(screen.getByTestId("probe")).toHaveAttribute("data-locale", "en");
  });
});
