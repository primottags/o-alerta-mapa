// Triagem automática SIMULADA para a demo do hackathon.
// Na versão final, a classificação vem de um modelo de linguagem (texto/áudio transcrito)
// e de um modelo de visão (foto). Aqui usamos regras transparentes para o pitch.
import { areaDeRisco } from "./geo";
import type { Categoria, NivelAgua, Ocorrencia } from "./mock-data";

export const ORGAOS = {
  defesa: "Defesa Civil Municipal",
  sesan: "SESAN — Saneamento (Prefeitura de Belém)",
  coleta: "Limpeza urbana / coleta (Prefeitura de Belém)",
  semma: "SEMMA — Meio Ambiente",
} as const;

export type Prioridade = "alta" | "media" | "baixa";

export type ResultadoTriagem = {
  categoria: Categoria;
  confianca: number; // 0–100
  nivel_agua?: NivelAgua;
  passagem_bloqueada?: boolean;
  orgao: string;
  motivo_orgao: string;
  prioridade: Prioridade;
  pontos: number;
  fatores: string[];
  area_risco: string | null;
  duplicata?: { id: string; titulo: string; distancia_m: number };
  titulo_sugerido: string;
};

const sem = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const tem = (t: string, termos: string[]) => termos.filter((k) => t.includes(k));

const T_AGUA = [
  "alag",
  "agua",
  "inund",
  "transbord",
  "chuva",
  "mare",
  "enchente",
  "bueiro",
  "canal cheio",
  "lago",
  "ilhad",
];
const T_LIXO = [
  "lixo",
  "entulho",
  "descarte",
  "coleta",
  "caminhao",
  "sacos",
  "garrafa",
  "pet",
  "pneu",
  "sofa",
  "colchao",
  "isopor",
  "lixao",
  "urubu",
  "rato",
];
const T_BLOQ = [
  "nao da pra passar",
  "nao passa",
  "bloque",
  "ilhad",
  "carro morreu",
  "onibus desvi",
  "intransitavel",
  "fechad",
];
const T_URGENTE = [
  "idos",
  "crianca",
  "bebe",
  "escola",
  "ilhad",
  "doente",
  "cadeirante",
  "acamad",
  "choque",
  "fio",
];

export function distanciaM(a: [number, number], b: [number, number]): number {
  const R = 6371000;
  const rad = (g: number) => (g * Math.PI) / 180;
  const dLat = rad(b[0] - a[0]);
  const dLng = rad(b[1] - a[1]);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function nivel(t: string): NivelAgua | undefined {
  if (/cintura|peito|pescoco|entrando nas casas|dentro de casa/.test(t)) return "cintura";
  if (/joelho|canela.*joelho|porta do carro|porta/.test(t)) return "joelho";
  if (/canela|tornozelo|poca|pouca agua/.test(t)) return "canela";
  return undefined;
}

export function triar(
  texto: string,
  posicao: [number, number],
  existentes: Ocorrencia[] = [],
  categoriaInformada?: Categoria,
): ResultadoTriagem {
  const t = sem(texto);
  const hitsAgua = tem(t, T_AGUA);
  const hitsLixo = tem(t, T_LIXO);

  let categoria: Categoria;
  let confianca: number;
  if (categoriaInformada) {
    categoria = categoriaInformada;
    confianca = 99;
  } else {
    categoria = hitsLixo.length > hitsAgua.length ? "lixo" : "alagamento";
    const a = Math.max(hitsAgua.length, hitsLixo.length);
    const b = Math.min(hitsAgua.length, hitsLixo.length);
    confianca = a === 0 ? 55 : Math.min(97, Math.round(70 + (a - b) * 9));
  }

  const fatores: string[] = [];
  let pontos = 0;

  const area_risco = areaDeRisco(posicao[0], posicao[1]);
  if (area_risco) {
    pontos += 3;
    fatores.push(`Dentro de área de risco mapeada (${area_risco})`);
  }

  let nivel_agua: NivelAgua | undefined;
  let passagem_bloqueada: boolean | undefined;
  if (categoria === "alagamento") {
    nivel_agua = nivel(t) ?? "canela";
    passagem_bloqueada = tem(t, T_BLOQ).length > 0 || nivel_agua === "cintura";
    const pn = { canela: 1, joelho: 2, cintura: 3 }[nivel_agua];
    pontos += pn;
    fatores.push(
      `Água ${nivel_agua === "canela" ? "na canela" : nivel_agua === "joelho" ? "no joelho" : "na cintura"}`,
    );
    if (passagem_bloqueada) {
      pontos += 2;
      fatores.push("Passagem bloqueada");
    }
  } else if (/canal|igarape|bueiro|comporta|rio/.test(t)) {
    pontos += 2;
    fatores.push("Lixo em canal/igarapé: risco de entupir a drenagem");
  }

  const vulner = tem(t, T_URGENTE);
  if (vulner.length) {
    pontos += 2;
    fatores.push("Pessoas vulneráveis citadas (idosos, crianças, escola…)");
  }

  // duplicata: mesma categoria, aberta, a menos de 250 m
  let duplicata: ResultadoTriagem["duplicata"];
  for (const o of existentes) {
    if (o.categoria !== categoria || o.status === "resolvida") continue;
    const d = distanciaM(posicao, [o.lat, o.lng]);
    if (d <= 250 && (!duplicata || d < duplicata.distancia_m)) {
      duplicata = { id: o.id, titulo: o.titulo, distancia_m: Math.round(d) };
    }
  }
  if (duplicata) {
    pontos += 1;
    fatores.push("Já existe denúncia parecida por perto: vira confirmação");
  }

  // roteamento
  let orgao: string;
  let motivo_orgao: string;
  if (categoria === "alagamento") {
    if (passagem_bloqueada || nivel_agua === "cintura" || vulner.length) {
      orgao = ORGAOS.defesa;
      motivo_orgao = "Alagamento com risco a pessoas ou via bloqueada";
    } else {
      orgao = ORGAOS.sesan;
      motivo_orgao = "Drenagem urbana (bueiros, canais, comportas)";
    }
  } else if (/entulho|obra|clandestin|cacamba|pneu|oleo|despej/.test(t)) {
    orgao = ORGAOS.semma;
    motivo_orgao = "Descarte irregular é infração ambiental (fiscalização)";
  } else if (/canal|igarape|comporta|bueiro/.test(t)) {
    orgao = ORGAOS.sesan;
    motivo_orgao = "Limpeza de canais e drenagem";
  } else {
    orgao = ORGAOS.coleta;
    motivo_orgao = "Coleta domiciliar e pontos de lixo";
  }

  const prioridade: Prioridade = pontos >= 6 ? "alta" : pontos >= 3 ? "media" : "baixa";

  const titulo_sugerido =
    categoria === "alagamento"
      ? passagem_bloqueada
        ? "Rua alagada e bloqueada"
        : "Ponto de alagamento"
      : orgao === ORGAOS.semma
        ? "Descarte irregular"
        : /canal|igarape/.test(t)
          ? "Lixo no canal"
          : "Lixo acumulado / coleta atrasada";

  return {
    categoria,
    confianca,
    nivel_agua,
    passagem_bloqueada,
    orgao,
    motivo_orgao,
    prioridade,
    pontos,
    fatores,
    area_risco,
    duplicata,
    titulo_sugerido,
  };
}

export const PRIORIDADE_LABEL: Record<Prioridade, { label: string; cor: string }> = {
  alta: { label: "Prioridade alta", cor: "var(--risco)" },
  media: { label: "Prioridade média", cor: "var(--lixo)" },
  baixa: { label: "Prioridade baixa", cor: "var(--primary)" },
};

/** Exemplos de mensagens para a demo (WhatsApp / áudio transcrito). */
export const EXEMPLOS: {
  origem: "whatsapp" | "audio";
  texto: string;
  bairro: string;
  pos: [number, number];
}[] = [
  {
    origem: "whatsapp",
    texto:
      "Bom dia! A rua aqui na passagem tá toda alagada, água no joelho, criança não consegue ir pra escola. Não dá pra passar de carro.",
    bairro: "Jurunas",
    pos: [-1.4686, -48.4965],
  },
  {
    origem: "audio",
    texto:
      "Oi, tô mandando áudio porque é mais fácil. Jogaram um monte de entulho de obra e pneu dentro do canal ontem de noite, uma caçamba clandestina.",
    bairro: "Condor",
    pos: [-1.4742, -48.4792],
  },
  {
    origem: "whatsapp",
    texto: "O caminhão do lixo não passa faz uma semana, já tem rato e urubu na esquina.",
    bairro: "Marco",
    pos: [-1.4402, -48.463],
  },
];
