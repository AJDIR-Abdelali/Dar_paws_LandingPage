/** Keeps French ? ! : ; » on the same line as the word before them. */
export const nbsp = (s: string) => s.replace(/ ([?!:;»])/g, '\u00a0$1');
