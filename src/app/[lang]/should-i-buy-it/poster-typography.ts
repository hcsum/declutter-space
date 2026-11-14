/** CJK glyphs need roughly twice the space of Latin characters in headlines. */
export function posterTextLength(text: string) {
  return Array.from(text).reduce(
    (length, character) =>
      length +
      (/[\u2e80-\u9fff\uac00-\ud7af\uf900-\ufaff]/u.test(character) ? 2 : 1),
    0,
  );
}
