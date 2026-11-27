// Делит текст из Decap на абзацы (пустая строка = новый абзац).
export const paras = (t?: string | null): string[] => (t ?? '').split(/\n{2,}/).map(s => s.trim()).filter(Boolean);
