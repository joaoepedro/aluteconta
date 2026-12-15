/** Numeração das listas: 0 → "01". */
export const numerar = (indice: number) => String(indice + 1).padStart(2, '0');
