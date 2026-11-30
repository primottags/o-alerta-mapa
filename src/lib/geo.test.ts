import { describe, expect, it } from "vitest";
import { areaDeRisco, pontoNoPoligono, setorDeRisco } from "./geo";

describe("área de risco", () => {
  it("ponto dentro de um quadrado", () => {
    expect(
      pontoNoPoligono(
        [0.5, 0.5],
        [
          [0, 0],
          [0, 1],
          [1, 1],
          [1, 0],
        ],
      ),
    ).toBe(true);
  });
  it("ponto fora de um quadrado", () => {
    expect(
      pontoNoPoligono(
        [1.5, 0.5],
        [
          [0, 0],
          [0, 1],
          [1, 1],
          [1, 0],
        ],
      ),
    ).toBe(false);
  });
  it("Igarapé Tucunduba (Terra Firme) está no setor oficial SR_043 do SGB", () => {
    expect(areaDeRisco(-1.4664, -48.4537)).toBe("Risco muito alto de inundação (SGB SR 043)");
  });
  it("Jurunas (Caripunas) cai em setor de risco muito alto", () => {
    expect(setorDeRisco(-1.4719, -48.4932)?.codigo).toBe("SR_036");
  });
  it("Umarizal (Doca) fica fora", () => {
    expect(areaDeRisco(-1.4432, -48.4878)).toBeNull();
  });
});
