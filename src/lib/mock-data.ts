export type Categoria = "saude" | "assistencia" | "ambiente";

export const CATEGORIAS: Record<
  Categoria,
  { label: string; color: string; emoji: string; descricao: string }
> = {
  saude: {
    label: "Saúde",
    color: "var(--saude)",
    emoji: "🏥",
    descricao: "UPA, UBS, hospital, farmácia popular",
  },
  assistencia: {
    label: "Assistência Social",
    color: "var(--assistencia)",
    emoji: "🤝",
    descricao: "CRAS, CREAS, Bolsa Família, abrigo",
  },
  ambiente: {
    label: "Meio Ambiente",
    color: "var(--ambiente)",
    emoji: "🌳",
    descricao: "Lixo, esgoto, desmatamento, poluição",
  },
};

export type Pin = {
  id: string;
  categoria: Categoria;
  titulo: string;
  local: string;
  bairro: string;
  descricao: string;
  x: number; // % no mapa
  y: number;
  confirmacoes: number;
  ainda: number; // % que confirmou "ainda está"
  tempo: string;
  autor: string;
  status: "aberto" | "em_resposta" | "resolvido";
};

export const PINS: Pin[] = [
  {
    id: "p1",
    categoria: "saude",
    titulo: "Falta de dipirona injetável",
    local: "UPA da Sacramenta",
    bairro: "Sacramenta",
    descricao:
      "Cheguei às 7h com minha mãe com febre alta. Farmácia da UPA sem dipirona injetável há 3 dias.",
    x: 32,
    y: 42,
    confirmacoes: 47,
    ainda: 89,
    tempo: "há 12 min",
    autor: "Marlene S.",
    status: "aberto",
  },
  {
    id: "p2",
    categoria: "saude",
    titulo: "Fila de 6h para consulta",
    local: "UPA do Guamá",
    bairro: "Guamá",
    descricao: "Só 1 clínico geral atendendo. Idosos esperando sentados no chão.",
    x: 58,
    y: 66,
    confirmacoes: 132,
    ainda: 94,
    tempo: "há 34 min",
    autor: "João P.",
    status: "em_resposta",
  },
  {
    id: "p3",
    categoria: "assistencia",
    titulo: "CRAS fechado sem aviso",
    local: "CRAS Terra Firme",
    bairro: "Terra Firme",
    descricao: "Vim buscar declaração do CadÚnico. Portão fechado, sem cartaz explicando.",
    x: 68,
    y: 48,
    confirmacoes: 23,
    ainda: 71,
    tempo: "há 1 h",
    autor: "Ana R.",
    status: "aberto",
  },
  {
    id: "p4",
    categoria: "ambiente",
    titulo: "Igarapé com óleo",
    local: "Igarapé do Tucunduba",
    bairro: "Guamá",
    descricao: "Mancha de óleo escura descendo desde a ponte. Peixes mortos na margem.",
    x: 52,
    y: 74,
    confirmacoes: 88,
    ainda: 82,
    tempo: "há 2 h",
    autor: "Carlos M.",
    status: "aberto",
  },
  {
    id: "p5",
    categoria: "ambiente",
    titulo: "Lixão a céu aberto",
    local: "Rua dos Mundurucus",
    bairro: "Cremação",
    descricao: "Caminhão não passa há 5 dias. Ratos e urubus. Escola do lado.",
    x: 42,
    y: 55,
    confirmacoes: 61,
    ainda: 77,
    tempo: "há 3 h",
    autor: "Fátima L.",
    status: "resolvido",
  },
  {
    id: "p6",
    categoria: "assistencia",
    titulo: "Cesta básica negada",
    local: "CREAS Marambaia",
    bairro: "Marambaia",
    descricao: "Disseram que acabou. Vim 3 vezes esta semana.",
    x: 76,
    y: 28,
    confirmacoes: 14,
    ainda: 64,
    tempo: "há 4 h",
    autor: "Rosa B.",
    status: "aberto",
  },
  {
    id: "p7",
    categoria: "saude",
    titulo: "Sem médico pediatra",
    local: "UBS Pedreira",
    bairro: "Pedreira",
    descricao: "Bebê com tosse. Falam que o pediatra saiu de férias e não repuseram.",
    x: 24,
    y: 60,
    confirmacoes: 39,
    ainda: 86,
    tempo: "há 5 h",
    autor: "Luana C.",
    status: "aberto",
  },
];

export const BAIRROS_RANKING = [
  { bairro: "Guamá", ocorrencias: 47, tendencia: 12 },
  { bairro: "Sacramenta", ocorrencias: 33, tendencia: 8 },
  { bairro: "Terra Firme", ocorrencias: 29, tendencia: -3 },
  { bairro: "Pedreira", ocorrencias: 21, tendencia: 5 },
  { bairro: "Marambaia", ocorrencias: 18, tendencia: 2 },
  { bairro: "Cremação", ocorrencias: 14, tendencia: -1 },
];
