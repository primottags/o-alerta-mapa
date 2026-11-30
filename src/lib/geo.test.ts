import { describe, expect, it } from "vitest";
import { areaDeRisco, pontoNoPoligono } from "./geo";

describe("área de risco", () => {
  it("ponto dentro de um quadrado", () => {
    expect(pontoNoPoligono([0.5, 0.5], [[0, 0], [0, 1], [1, 1], [1, 0]])).toBe(true);
  });
  it("ponto fora de um quadrado", () => {
    expect(pontoNoPoligono([1.5, 0.5], [[0, 0], [0, 1], [1, 1], [1, 0]])).toBe(false);
  });
  it("Tucunduba no Guamá está em área de risco", () => {
    expect(areaDeRisco(-1.4695, -48.4575)).toBe("Bacia do Tucunduba");
  });
  it("Umarizal (Doca) fica fora", () => {
    expect(areaDeRisco(-1.4432, -48.4878)).toBeNull();
  });
});
