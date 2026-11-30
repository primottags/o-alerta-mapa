import { describe, expect, it } from "vitest";
import { OCORRENCIAS } from "./mock-data";
import { distanciaM, EXEMPLOS, ORGAOS, triar } from "./triagem";

describe("triagem automática (simulada)", () => {
  it("alagamento com criança e rua bloqueada vai para a Defesa Civil com prioridade alta", () => {
    const e = EXEMPLOS[0]!;
    const r = triar(e.texto, e.pos, OCORRENCIAS);
    expect(r.categoria).toBe("alagamento");
    expect(r.nivel_agua).toBe("joelho");
    expect(r.passagem_bloqueada).toBe(true);
    expect(r.orgao).toBe(ORGAOS.defesa);
    expect(r.prioridade).toBe("alta");
  });

  it("entulho e pneu no canal vira descarte irregular para a SEMMA", () => {
    const e = EXEMPLOS[1]!;
    const r = triar(e.texto, e.pos, OCORRENCIAS);
    expect(r.categoria).toBe("lixo");
    expect(r.orgao).toBe(ORGAOS.semma);
  });

  it("coleta atrasada vai para a limpeza urbana", () => {
    const e = EXEMPLOS[2]!;
    const r = triar(e.texto, e.pos, OCORRENCIAS);
    expect(r.categoria).toBe("lixo");
    expect(r.orgao).toBe(ORGAOS.coleta);
  });

  it("detecta denúncia duplicata a menos de 250 m", () => {
    const o = OCORRENCIAS.find((x) => x.id === "o1")!;
    const r = triar("canal transbordou de novo", [o.lat + 0.0005, o.lng], OCORRENCIAS);
    expect(r.duplicata?.id).toBe("o1");
  });

  it("distância aproximada correta", () => {
    expect(distanciaM([0, 0], [0, 0.001])).toBeGreaterThan(100);
    expect(distanciaM([0, 0], [0, 0.001])).toBeLessThan(120);
  });
});
