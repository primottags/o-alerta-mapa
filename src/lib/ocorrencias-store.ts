import { useSyncExternalStore } from "react";
import { OCORRENCIAS, type Ocorrencia } from "./mock-data";
import { supabase } from "./supabase";

type Voto = "ainda" | "resolveu";
export type Fonte = "carregando" | "online" | "offline";
type State = { lista: Ocorrencia[]; votos: Record<string, Voto>; fonte: Fonte };

type Linha = {
  id: string;
  categoria: Ocorrencia["categoria"];
  titulo: string;
  descricao: string;
  bairro: string;
  endereco: string;
  lat: number;
  lng: number;
  votos_total: number;
  votos_ainda: number;
  autor: string;
  status: Ocorrencia["status"];
  orgao_responsavel: string;
  origem: Ocorrencia["origem"];
  nivel_agua: Ocorrencia["nivel_agua"] | null;
  passagem_bloqueada: boolean | null;
  historico: Ocorrencia["historico"];
  simulada: boolean;
  criada_em: string;
};

// As denúncias simuladas são exibidas como se fossem recentes, para a demo não "envelhecer".
const REF_SIMULADAS =
  Math.max(...OCORRENCIAS.map((o) => new Date(o.criada_em).getTime())) + 3600_000;

export function tempoRelativo(criadaEm: string, simulada: boolean) {
  const agora = simulada ? REF_SIMULADAS : Date.now();
  const min = Math.max(0, Math.round((agora - new Date(criadaEm).getTime()) / 60_000));
  if (min < 1) return "agora";
  if (min < 60) return `há ${min} min`;
  const h = Math.round(min / 60);
  if (h < 48) return `há ${h} h`;
  return `há ${Math.round(h / 24)} dias`;
}

function deLinha(l: Linha): Ocorrencia {
  return {
    id: l.id,
    categoria: l.categoria,
    titulo: l.titulo,
    descricao: l.descricao,
    bairro: l.bairro,
    endereco: l.endereco,
    lat: l.lat,
    lng: l.lng,
    confirmacoes: l.votos_total,
    ainda: l.votos_total ? Math.round((l.votos_ainda / l.votos_total) * 100) : 0,
    tempo: tempoRelativo(l.criada_em, l.simulada),
    autor: l.autor,
    status: l.status,
    orgao_responsavel: l.orgao_responsavel,
    origem: l.origem,
    criada_em: l.criada_em,
    historico: l.historico ?? [],
    ...(l.nivel_agua ? { nivel_agua: l.nivel_agua } : {}),
    ...(l.passagem_bloqueada !== null ? { passagem_bloqueada: l.passagem_bloqueada } : {}),
  };
}

const inicial: State = { lista: OCORRENCIAS, votos: {}, fonte: "carregando" };
let state = inicial;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());
const set = (s: Partial<State>) => {
  state = { ...state, ...s };
  emit();
};

function upsert(o: Ocorrencia) {
  const existe = state.lista.some((x) => x.id === o.id);
  set({
    lista: existe ? state.lista.map((x) => (x.id === o.id ? o : x)) : [o, ...state.lista],
  });
}

let iniciado = false;
async function iniciar() {
  if (iniciado || typeof window === "undefined") return;
  iniciado = true;
  try {
    const { data, error } = await supabase
      .from("ocorrencias")
      .select("*")
      .order("criada_em", { ascending: false })
      .limit(500);
    if (error) throw error;
    set({ lista: (data as Linha[]).map(deLinha), fonte: "online" });
    supabase
      .channel("ocorrencias")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "ocorrencias" },
        (p) => p.new && "id" in p.new && upsert(deLinha(p.new as Linha)),
      )
      .subscribe();
  } catch (e) {
    console.warn("Espia Só: sem conexão com o banco, usando dados locais.", e);
    set({ fonte: "offline" });
  }
}

export async function votar(id: string, voto: Voto) {
  if (state.votos[id]) return;
  // otimista
  set({
    votos: { ...state.votos, [id]: voto },
    lista: state.lista.map((o) => {
      if (o.id !== id) return o;
      const sim = (o.ainda / 100) * o.confirmacoes + (voto === "ainda" ? 1 : 0);
      const total = o.confirmacoes + 1;
      return { ...o, confirmacoes: total, ainda: Math.round((sim / total) * 100) };
    }),
  });
  if (state.fonte !== "online") return;
  const { data, error } = await supabase.rpc("votar_ocorrencia", {
    p_id: id,
    p_ainda: voto === "ainda",
  });
  if (!error && data && (data as Linha).id) upsert(deLinha(data as Linha));
}

/** Registra uma denúncia. Mostra na hora e troca pela versão salva quando o banco responde. */
export async function adicionar(o: Ocorrencia) {
  upsert(o);
  if (state.fonte !== "online") return;
  const { data, error } = await supabase.rpc("registrar_ocorrencia", {
    p_categoria: o.categoria,
    p_titulo: o.titulo,
    p_descricao: o.descricao,
    p_bairro: o.bairro,
    p_endereco: o.endereco,
    p_lat: o.lat,
    p_lng: o.lng,
    p_orgao: o.orgao_responsavel,
    p_origem: o.origem,
    p_nivel_agua: o.nivel_agua ?? null,
    p_passagem_bloqueada: o.passagem_bloqueada ?? null,
    p_autor: o.autor,
  });
  if (error || !data) {
    console.warn("Espia Só: denúncia não foi salva no banco.", error);
    return;
  }
  const salva = deLinha(data as Linha);
  set({ lista: [salva, ...state.lista.filter((x) => x.id !== o.id && x.id !== salva.id)] });
}

export function useOcorrencias() {
  return useSyncExternalStore(
    (f) => {
      subs.add(f);
      void iniciar();
      return () => subs.delete(f);
    },
    () => state,
    () => inicial,
  );
}
