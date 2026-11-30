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

export function areaDeRisco(lat: number, lng: number): string | null {
  const a = AREAS_RISCO.find((r) => pontoNoPoligono([lat, lng], r.poligono));
  return a ? a.nome : null;
}
