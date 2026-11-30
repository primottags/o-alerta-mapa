import { AREAS_RISCO } from "./mock-data";

/** Ray casting. Ponto e polígono em [lat, lng]. */
export function pontoNoPoligono(p: [number, number], poly: [number, number][]): boolean {
  const [y, x] = p;
  let dentro = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [yi, xi] = poly[i]!;
    const [yj, xj] = poly[j]!;
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) dentro = !dentro;
  }
  return dentro;
}

/** Setor de risco oficial (SGB/CPRM) que contém o ponto, se houver. */
export function setorDeRisco(lat: number, lng: number) {
  return AREAS_RISCO.find((r) => pontoNoPoligono([lat, lng], r.poligono)) ?? null;
}

export function rotuloSetor(s: { codigo: string; grau: string; tipologia: string }): string {
  return `Risco ${s.grau.toLowerCase()} de ${s.tipologia.toLowerCase()} (SGB ${s.codigo.replace("_", " ")})`;
}

export function areaDeRisco(lat: number, lng: number): string | null {
  const s = setorDeRisco(lat, lng);
  return s ? rotuloSetor(s) : null;
}
