import { decimalSeparator } from "../i18n/format";

// Campo de peso com decimais: o usuário digita "62,5" ou "62.5"; o texto cru fica no campo
// enquanto digita e o número é lido daqui.

/** Lê o texto de um campo de peso. Aceita vírgula ou ponto; null se vazio, só separador ou não numérico. */
export function parseWeightInput(text: string): number | null {
  const t = text.trim().replace(",", ".");
  if (!/^\d*\.?\d*$/.test(t) || !/\d/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/** Weight to show/edit: integers without decimals ("60"), decimals with the active language's
 * separator ("62,5" in pt-BR, "62.5" in English); null → "". */
export function formatWeight(n: number | null): string {
  if (n == null) return "";
  return Number.isInteger(n)
    ? String(n)
    : String(n).replace(".", decimalSeparator());
}
