// Estado de texto de um campo de peso com decimal ("62,5"/"62.5"), usado na sessão e no editor.
// O texto cru fica no campo enquanto digita; texto válido (ou vazio) já vai para o valor, inválido
// não mexe nele; commit (blur/submit/✓) confirma e normaliza ("62." → "62", inválido volta ao valor).
import { useEffect, useState } from "react";
import { formatWeight, parseWeightInput } from "../utils/weightInput";
import { useLanguage } from "../i18n/useLanguage";

export function useWeightText(
  value: number | null,
  onChange: (w: number | null) => void,
) {
  const [text, setText] = useState(() => formatWeight(value));

  // Value changed from outside (e.g. undo restores what was typed) — reflect it if the text disagrees.
  useEffect(() => {
    setText((t) => (parseWeightInput(t) === value ? t : formatWeight(value)));
  }, [value]);

  // Language changed: show the value with the new decimal separator.
  const language = useLanguage();
  useEffect(() => {
    setText((t) => (parseWeightInput(t) === value ? formatWeight(value) : t));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  const onChangeText = (t: string) => {
    setText(t);
    if (!t.trim()) onChange(null);
    else {
      const n = parseWeightInput(t);
      if (n != null) onChange(n);
    }
  };

  const commit = () => {
    const n = text.trim() ? parseWeightInput(text) : null;
    const next = text.trim() && n == null ? value : n;
    if (next !== value) onChange(next);
    setText(formatWeight(next));
  };

  return { text, onChangeText, commit };
}
