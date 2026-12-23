/** Data files are typed with straight quotes; the page prints curly ones. */
export const curly = (text: string) =>
  text
    .replace(/(^|[\s(])"/g, "$1\u201c")
    .replaceAll('"', "\u201d")
    .replace(/(^|[\s(])'/g, "$1\u2018")
    .replaceAll("'", "\u2019");
