/** The words in some text, for searching: lowercase, without accents or apostrophes. */
export const words = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f'\u2019]/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

/** Whether what someone typed starts a word we know, or is a longer form of it ("plumbers"). */
export const sameWord = (known: string, typed: string) =>
  known.startsWith(typed) || (known.length > 3 && typed.startsWith(known));

/** Data files are typed with straight quotes; the page prints curly ones. */
export const curly = (text: string) =>
  text
    .replace(/(^|[\s(])"/g, "$1\u201c")
    .replaceAll('"', "\u201d")
    .replace(/(^|[\s(])'/g, "$1\u2018")
    .replaceAll("'", "\u2019");

/** Small numbers as words: "a six-month commitment". */
export const inWords = (n: number) =>
  ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"][n] ??
  String(n);

/** Starts with a capital letter. */
export const sentence = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
