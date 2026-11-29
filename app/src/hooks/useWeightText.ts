// Estado de texto de um campo de peso com decimal ("62,5"/"62.5"), usado na sessão e no editor.
// O texto cru fica no campo enquanto digita; texto válido (ou vazio) já vai para o valor, inválido
// não mexe nele; commit (blur/submit/✓) confirma e normaliza ("62." → "62", inválido volta ao valor).
import { useEffect, useState } from "react";
import { formatWeight, parseWeightInput } from "../utils/weightInput";

export function useWeightText(
  value: number | null,
  onChange: (w: number | null) => void,
) {
  const [text, setText] = useState(() => formatWeight(value));

  // Valor mudou por fora (ex.: desfazer restaura o digitado) — reflete no campo se o texto não bate.
  useEffect(() => {
    setText((t) => (parseWeightInput(t) === value ? t : formatWeight(value)));
  }, [value]);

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
