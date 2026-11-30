import { useSyncExternalStore } from "react";
import { OCORRENCIAS, type Ocorrencia } from "./mock-data";

type Voto = "ainda" | "resolveu";
type State = { lista: Ocorrencia[]; votos: Record<string, Voto> };

const inicial: State = { lista: OCORRENCIAS, votos: {} };
let state = inicial;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());

export function votar(id: string, voto: Voto) {
  if (state.votos[id]) return;
  state = {
    votos: { ...state.votos, [id]: voto },
    lista: state.lista.map((o) => {
      if (o.id !== id) return o;
      const sim = (o.ainda / 100) * o.confirmacoes + (voto === "ainda" ? 1 : 0);
      const total = o.confirmacoes + 1;
      return { ...o, confirmacoes: total, ainda: Math.round((sim / total) * 100) };
    }),
  };
  emit();
}

export function adicionar(o: Ocorrencia) {
  state = { ...state, lista: [o, ...state.lista] };
  emit();
}

export function useOcorrencias() {
  return useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => state,
    () => inicial,
  );
}
