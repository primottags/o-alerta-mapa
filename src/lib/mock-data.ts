// DADOS SIMULADOS para pitch — nenhuma ocorrência abaixo é real.
export type Categoria = "alagamento" | "lixo";
export type Status = "recebida" | "encaminhada" | "em_atendimento" | "resolvida";
export type Origem = "app" | "whatsapp" | "audio";
export type NivelAgua = "canela" | "joelho" | "cintura";

export const CATEGORIAS: Record<
  Categoria,
  { label: string; color: string; emoji: string; descricao: string }
> = {
  alagamento: {
    label: "Alagamento",
    color: "var(--alagamento)",
    emoji: "🌊",
    descricao: "Rua alagada, canal transbordando, bueiro entupido",
  },
  lixo: {
    label: "Lixo / descarte",
    color: "var(--lixo)",
    emoji: "🗑️",
    descricao: "Lixo em canal/igarapé, descarte irregular, coleta atrasada, entulho",
  },
};

export const STATUS_LABEL: Record<Status, string> = {
  recebida: "Recebida",
  encaminhada: "Encaminhada",
  em_atendimento: "Em atendimento",
  resolvida: "Resolvida",
};

export const NIVEL_LABEL: Record<NivelAgua, string> = {
  canela: "Na canela",
  joelho: "No joelho",
  cintura: "Na cintura",
};

export const ORIGEM_LABEL: Record<Origem, string> = {
  app: "📱 App",
  whatsapp: "💬 WhatsApp",
  audio: "🎙️ Áudio",
};

export type Ocorrencia = {
  id: string;
  categoria: Categoria;
  titulo: string;
  descricao: string;
  bairro: string;
  endereco: string;
  lat: number;
  lng: number;
  confirmacoes: number;
  ainda: number; // % que confirmou "ainda está"
  tempo: string;
  autor: string;
  status: Status;
  orgao_responsavel: string;
  origem: Origem;
  criada_em: string;
  historico: { status: Status; data: string }[];
  nivel_agua?: NivelAgua;
  passagem_bloqueada?: boolean;
};

type Base = Omit<Ocorrencia, "historico">;

function hist(o: Base): Ocorrencia {
  const ordem: Status[] = ["recebida", "encaminhada", "em_atendimento", "resolvida"];
  const ate = ordem.indexOf(o.status);
  const t0 = new Date(o.criada_em).getTime();
  return {
    ...o,
    historico: ordem.slice(0, ate + 1).map((s, i) => ({
      status: s,
      data: new Date(t0 + i * 5 * 3600_000).toISOString(),
    })),
  };
}

const SESAN = "SESAN — Saneamento (Prefeitura de Belém)";
const DEFESA = "Defesa Civil Municipal";
const COLETA = "Limpeza urbana / coleta (Prefeitura de Belém)";
const SEMMA = "SEMMA — Meio Ambiente";

const BASE: Base[] = [
  { id: "o1", categoria: "alagamento", titulo: "Canal da Tamandaré transbordou", descricao: "Depois da chuva da tarde a água do canal subiu e invadiu as casas da passagem.", bairro: "Jurunas", endereco: "Av. Tamandaré, próx. ao canal", lat: -1.4612, lng: -48.4958, confirmacoes: 64, ainda: 91, tempo: "há 8 min", autor: "Marlene S.", status: "recebida", orgao_responsavel: DEFESA, origem: "whatsapp", criada_em: "2026-11-30T09:10:00-03:00", nivel_agua: "joelho", passagem_bloqueada: true },
  { id: "o2", categoria: "alagamento", titulo: "Rua alagada na Estrada Nova", descricao: "Maré alta + chuva. Ônibus desviando, criança não conseguiu ir pra escola.", bairro: "Condor", endereco: "Rua Bernardo Sayão (Estrada Nova)", lat: -1.4752, lng: -48.4835, confirmacoes: 118, ainda: 94, tempo: "há 15 min", autor: "João P.", status: "encaminhada", orgao_responsavel: DEFESA, origem: "app", criada_em: "2026-11-30T07:40:00-03:00", nivel_agua: "cintura", passagem_bloqueada: true },
  { id: "o3", categoria: "lixo", titulo: "Lixo acumulado no Tucunduba", descricao: "Sacos, garrafas PET e até sofá dentro do igarapé. Água parada e mau cheiro.", bairro: "Guamá", endereco: "Igarapé do Tucunduba, ponte da R. Barão de Igarapé-Miri", lat: -1.4695, lng: -48.4575, confirmacoes: 87, ainda: 88, tempo: "há 22 min", autor: "Carlos M.", status: "em_atendimento", orgao_responsavel: COLETA, origem: "app", criada_em: "2026-11-29T16:20:00-03:00" },
  { id: "o4", categoria: "alagamento", titulo: "Bueiro entupido na Terra Firme", descricao: "Bueiro tomado de lixo, qualquer chuva vira lago na esquina.", bairro: "Terra Firme", endereco: "Passagem Celso Malcher, esq. Rua São Domingos", lat: -1.4588, lng: -48.4518, confirmacoes: 41, ainda: 83, tempo: "há 40 min", autor: "Ana R.", status: "recebida", orgao_responsavel: SESAN, origem: "audio", criada_em: "2026-11-30T08:05:00-03:00", nivel_agua: "canela", passagem_bloqueada: false },
  { id: "o5", categoria: "lixo", titulo: "Descarte irregular de entulho", descricao: "Caçamba clandestina despejando entulho na beira do canal à noite.", bairro: "Cremação", endereco: "Tv. 14 de Março, próx. Bacia da Estrada Nova", lat: -1.4662, lng: -48.4812, confirmacoes: 29, ainda: 79, tempo: "há 1 h", autor: "Fátima L.", status: "encaminhada", orgao_responsavel: SEMMA, origem: "whatsapp", criada_em: "2026-11-29T21:30:00-03:00" },
  { id: "o6", categoria: "alagamento", titulo: "Canal do Galo cheio até a borda", descricao: "Canal no limite. Moradores tirando móveis do chão.", bairro: "Pedreira", endereco: "Canal do Galo, Tv. Humaitá", lat: -1.4352, lng: -48.4712, confirmacoes: 52, ainda: 86, tempo: "há 1 h", autor: "Luana C.", status: "em_atendimento", orgao_responsavel: DEFESA, origem: "app", criada_em: "2026-11-30T06:15:00-03:00", nivel_agua: "joelho", passagem_bloqueada: false },
  { id: "o7", categoria: "lixo", titulo: "Coleta atrasada há 6 dias", descricao: "Caminhão não passa desde segunda. Ratos e urubus perto da escola.", bairro: "Sacramenta", endereco: "Passagem Mariano, próx. Bacia do Una", lat: -1.4262, lng: -48.4715, confirmacoes: 73, ainda: 92, tempo: "há 2 h", autor: "Rosa B.", status: "recebida", orgao_responsavel: COLETA, origem: "whatsapp", criada_em: "2026-11-29T10:00:00-03:00" },
  { id: "o8", categoria: "alagamento", titulo: "Av. alagada no Telégrafo", descricao: "Carro morreu no meio da rua. Água até o joelho na frente da feira.", bairro: "Telégrafo", endereco: "Av. Senador Lemos, próx. Canal da Visconde", lat: -1.4318, lng: -48.4822, confirmacoes: 66, ainda: 77, tempo: "há 2 h", autor: "Pedro A.", status: "encaminhada", orgao_responsavel: DEFESA, origem: "app", criada_em: "2026-11-30T05:50:00-03:00", nivel_agua: "joelho", passagem_bloqueada: true },
  { id: "o9", categoria: "lixo", titulo: "Lixo flutuando no Canal São Joaquim", descricao: "Tapete de garrafas e isopor travando a comporta.", bairro: "Barreiro", endereco: "Canal São Joaquim, Rua Arthur Bernardes", lat: -1.4188, lng: -48.4698, confirmacoes: 58, ainda: 90, tempo: "há 3 h", autor: "Sebastião N.", status: "em_atendimento", orgao_responsavel: SESAN, origem: "audio", criada_em: "2026-11-28T14:10:00-03:00" },
  { id: "o10", categoria: "alagamento", titulo: "Canal da Doca subiu com a maré", descricao: "Calçada da Doca coberta de água, pedestre andando pelo meio da pista.", bairro: "Umarizal", endereco: "Av. Visconde de Souza Franco (Doca)", lat: -1.4432, lng: -48.4878, confirmacoes: 34, ainda: 62, tempo: "há 3 h", autor: "Juliana F.", status: "resolvida", orgao_responsavel: SESAN, origem: "app", criada_em: "2026-11-29T18:00:00-03:00", nivel_agua: "canela", passagem_bloqueada: false },
  { id: "o11", categoria: "lixo", titulo: "Ponto viciado de lixo", descricao: "Esquina virou lixão. Já tem colchão e pneus.", bairro: "Marco", endereco: "Tv. Mauriti, esq. Av. Duque de Caxias", lat: -1.4398, lng: -48.4635, confirmacoes: 22, ainda: 81, tempo: "há 4 h", autor: "Ricardo T.", status: "recebida", orgao_responsavel: COLETA, origem: "whatsapp", criada_em: "2026-11-30T04:20:00-03:00" },
  { id: "o12", categoria: "alagamento", titulo: "Passagem alagada no Guamá", descricao: "Água preta entrando nas casas. Idosa ilhada no segundo andar.", bairro: "Guamá", endereco: "Passagem Pantoja, próx. Tucunduba", lat: -1.4668, lng: -48.4625, confirmacoes: 97, ainda: 95, tempo: "há 4 h", autor: "Neide O.", status: "em_atendimento", orgao_responsavel: DEFESA, origem: "audio", criada_em: "2026-11-30T03:00:00-03:00", nivel_agua: "cintura", passagem_bloqueada: true },
  { id: "o13", categoria: "lixo", titulo: "Entulho bloqueando canal", descricao: "Restos de obra jogados dentro do canal, água não escoa.", bairro: "Jurunas", endereco: "Rua dos Mundurucus, Bacia da Estrada Nova", lat: -1.4705, lng: -48.4905, confirmacoes: 31, ainda: 74, tempo: "há 5 h", autor: "Wellington S.", status: "encaminhada", orgao_responsavel: SEMMA, origem: "app", criada_em: "2026-11-29T11:45:00-03:00" },
  { id: "o14", categoria: "alagamento", titulo: "Bacia do Una: rua virou rio", descricao: "Comporta não abriu a tempo. Rua inteira debaixo d'água.", bairro: "Sacramenta", endereco: "Av. Pedro Miranda, próx. Canal do Una", lat: -1.4295, lng: -48.4655, confirmacoes: 81, ainda: 87, tempo: "há 6 h", autor: "Cláudia V.", status: "encaminhada", orgao_responsavel: SESAN, origem: "whatsapp", criada_em: "2026-11-30T01:30:00-03:00", nivel_agua: "joelho", passagem_bloqueada: true },
  { id: "o15", categoria: "lixo", titulo: "Lixo na margem do canal", descricao: "Moradores denunciam que barco de coleta não passa há 2 semanas.", bairro: "Condor", endereco: "Canal da Quintino, Bacia da Estrada Nova", lat: -1.4735, lng: -48.4785, confirmacoes: 18, ainda: 72, tempo: "há 7 h", autor: "Raimundo C.", status: "recebida", orgao_responsavel: COLETA, origem: "audio", criada_em: "2026-11-29T08:00:00-03:00" },
  { id: "o16", categoria: "alagamento", titulo: "Bueiro sem tampa e alagado", descricao: "Não dá pra ver o buraco com a água. Perigo para quem passa.", bairro: "Cremação", endereco: "Rua Conceição, esq. Tv. Padre Eutíquio", lat: -1.4628, lng: -48.4845, confirmacoes: 26, ainda: 58, tempo: "há 9 h", autor: "Simone P.", status: "resolvida", orgao_responsavel: SESAN, origem: "app", criada_em: "2026-11-28T19:10:00-03:00", nivel_agua: "canela", passagem_bloqueada: false },
  { id: "o17", categoria: "lixo", titulo: "Descarte de pneus no igarapé", descricao: "Dezenas de pneus no leito, risco de dengue.", bairro: "Terra Firme", endereco: "Igarapé do Tucunduba, R. Lauro Sodré", lat: -1.4618, lng: -48.4548, confirmacoes: 44, ainda: 85, tempo: "há 10 h", autor: "Diego M.", status: "encaminhada", orgao_responsavel: SEMMA, origem: "whatsapp", criada_em: "2026-11-28T09:30:00-03:00" },
  { id: "o18", categoria: "alagamento", titulo: "Canal transbordando na Pedreira", descricao: "Água subiu rápido, carros estacionados com água na porta.", bairro: "Pedreira", endereco: "Tv. Mauriti, próx. Canal do Galo", lat: -1.4375, lng: -48.4668, confirmacoes: 37, ainda: 80, tempo: "há 12 h", autor: "Beatriz L.", status: "recebida", orgao_responsavel: DEFESA, origem: "app", criada_em: "2026-11-29T22:40:00-03:00", nivel_agua: "joelho", passagem_bloqueada: false },
];

export const OCORRENCIAS: Ocorrencia[] = BASE.map(hist);

export const BELEM_CENTER: [number, number] = [-1.4558, -48.4902];

/** Camada ILUSTRATIVA de áreas de risco (aprox.). Formato [lat, lng]. */
export const AREAS_RISCO: { nome: string; poligono: [number, number][] }[] = [
  { nome: "Bacia do Una", poligono: [[-1.414, -48.479], [-1.414, -48.461], [-1.441, -48.461], [-1.441, -48.479]] },
  { nome: "Bacia da Estrada Nova", poligono: [[-1.465, -48.499], [-1.467, -48.472], [-1.481, -48.472], [-1.479, -48.499]] },
  { nome: "Bacia do Tucunduba", poligono: [[-1.456, -48.465], [-1.456, -48.449], [-1.474, -48.449], [-1.474, -48.465]] },
  { nome: "Bacia da Tamandaré", poligono: [[-1.456, -48.501], [-1.456, -48.491], [-1.465, -48.491], [-1.465, -48.501]] },
];

/** Traçados aproximados de canais e igarapés. */
export const CANAIS: { nome: string; linha: [number, number][] }[] = [
  { nome: "Canal da Tamandaré", linha: [[-1.4575, -48.5000], [-1.4605, -48.4960], [-1.4630, -48.4925]] },
  { nome: "Canal da Doca", linha: [[-1.4440, -48.4930], [-1.4435, -48.4880], [-1.4420, -48.4820]] },
  { nome: "Igarapé do Tucunduba", linha: [[-1.4750, -48.4590], [-1.4700, -48.4580], [-1.4640, -48.4560], [-1.4580, -48.4545]] },
  { nome: "Canal do Galo", linha: [[-1.4300, -48.4760], [-1.4350, -48.4715], [-1.4385, -48.4665]] },
  { nome: "Canal do Una", linha: [[-1.4150, -48.4760], [-1.4230, -48.4700], [-1.4300, -48.4650], [-1.4380, -48.4620]] },
  { nome: "Canal São Joaquim", linha: [[-1.4150, -48.4720], [-1.4190, -48.4695], [-1.4240, -48.4660]] },
  { nome: "Canal da Estrada Nova", linha: [[-1.4700, -48.4960], [-1.4740, -48.4880], [-1.4760, -48.4800], [-1.4750, -48.4720]] },
];
