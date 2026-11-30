import { useState } from "react";
import { MapaReal } from "@/components/MapaReal";
import {
  BELEM_CENTER, CATEGORIAS, NIVEL_LABEL, ORIGEM_LABEL, STATUS_LABEL,
  type Categoria, type NivelAgua,
} from "@/lib/mock-data";
import { adicionar, useOcorrencias, votar } from "@/lib/ocorrencias-store";
import { PRIORIDADE_LABEL, triar } from "@/lib/triagem";

type Tab = "mapa" | "criar" | "feed";

export function PhoneMockup({
  initialTab = "mapa",
  compact = false,
}: {
  initialTab?: Tab;
  compact?: boolean;
}) {
  const [tab, setTab] = useState<Tab>(initialTab);

  return (
    <div
      className={`relative mx-auto ${compact ? "w-[280px]" : "w-[320px]"} aspect-[9/19.5] rounded-[42px] border-[10px] bg-ink pin-shadow`}
      style={{ borderColor: "var(--ink)" }}
    >
      <div className="absolute left-1/2 top-0 z-[600] h-6 w-32 -translate-x-1/2 rounded-b-2xl bg-ink" />
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[32px] bg-background">
        <div className="flex items-center justify-between px-5 pt-3 pb-1 text-[10px] font-semibold text-foreground">
          <span>9:41</span>
          <span>●●●● 5G</span>
        </div>
        <div className="relative flex-1 overflow-hidden">
          {tab === "mapa" && <MapaReal compact />}
          {tab === "criar" && <CriarScreen onPublicar={() => setTab("mapa")} />}
          {tab === "feed" && <FeedScreen />}
        </div>
        <nav className="relative z-[600] grid grid-cols-3 border-t border-border bg-card">
          <TabButton icon="🗺️" label="Mapa" active={tab === "mapa"} onClick={() => setTab("mapa")} />
          <TabButton icon="＋" label="Denunciar" active={tab === "criar"} onClick={() => setTab("criar")} big />
          <TabButton icon="💬" label="Feed" active={tab === "feed"} onClick={() => setTab("feed")} />
        </nav>
      </div>
    </div>
  );
}

function TabButton({ icon, label, active, onClick, big }: { icon: string; label: string; active: boolean; onClick: () => void; big?: boolean }) {
  return (
    <button onClick={onClick}
      className={`flex flex-col items-center gap-0.5 py-2 text-[10px] font-semibold transition-colors ${active ? "text-primary" : "text-muted-foreground"}`}>
      <span className={`flex items-center justify-center ${big ? "h-8 w-8 rounded-full text-lg text-primary-foreground" : "text-base"}`}
        style={big ? { background: "var(--primary)" } : undefined}>
        {icon}
      </span>
      <span>{label}</span>
    </button>
  );
}

const Label = ({ children }: { children: React.ReactNode }) => (
  <div className="mt-3 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{children}</div>
);

function CriarScreen({ onPublicar }: { onPublicar: () => void }) {
  const [cat, setCat] = useState<Categoria>("alagamento");
  const [nivel, setNivel] = useState<NivelAgua>("joelho");
  const [bloq, setBloq] = useState(true);
  const [desc, setDesc] = useState("");
  const { lista } = useOcorrencias();
  const textoTriagem = `${desc} ${cat === "alagamento" ? `agua no ${nivel === "canela" ? "canela" : nivel === "joelho" ? "joelho" : "cintura"}${bloq ? " nao da pra passar" : ""}` : ""}`;
  const tri = triar(textoTriagem, BELEM_CENTER, lista, cat);

  function publicar() {
    const agora = new Date();
    adicionar({
      id: `novo-${agora.getTime()}`,
      categoria: cat,
      titulo: tri.titulo_sugerido,
      descricao: desc.trim() || "Denúncia enviada agora pela demo.",
      bairro: "Batista Campos",
      endereco: "Sua localização atual (GPS)",
      lat: BELEM_CENTER[0], lng: BELEM_CENTER[1],
      confirmacoes: 1, ainda: 100, tempo: "agora", autor: "Você",
      status: "recebida",
      orgao_responsavel: tri.orgao,
      origem: "app",
      criada_em: agora.toISOString(),
      historico: [{ status: "recebida", data: agora.toISOString() }],
      ...(cat === "alagamento" ? { nivel_agua: nivel, passagem_bloqueada: bloq } : {}),
    });
    onPublicar();
  }

  return (
    <div className="flex h-full flex-col overflow-y-auto px-4 py-3">
      <h3 className="text-[15px] font-bold text-foreground">Nova denúncia</h3>
      <p className="text-[10px] text-muted-foreground">30 segundos. Você ajuda a cidade toda.</p>
      <Label>Categoria</Label>
      <div className="mt-1 grid grid-cols-2 gap-1.5">
        {(Object.keys(CATEGORIAS) as Categoria[]).map((k) => (
          <button key={k} onClick={() => setCat(k)}
            className={`flex flex-col items-center gap-1 rounded-xl border-2 p-2 text-[10px] font-semibold transition ${cat === k ? "border-transparent text-white" : "border-border bg-card text-foreground"}`}
            style={cat === k ? { background: CATEGORIAS[k].color } : undefined}>
            <span className="text-lg">{CATEGORIAS[k].emoji}</span>
            {CATEGORIAS[k].label}
          </button>
        ))}
      </div>
      {cat === "alagamento" && (
        <>
          <Label>Nível da água</Label>
          <div className="mt-1 grid grid-cols-3 gap-1">
            {(Object.keys(NIVEL_LABEL) as NivelAgua[]).map((n) => (
              <button key={n} onClick={() => setNivel(n)}
                className={`rounded-lg border py-1.5 text-[10px] font-semibold ${nivel === n ? "border-transparent text-white" : "border-border bg-card text-foreground"}`}
                style={nivel === n ? { background: "var(--alagamento)" } : undefined}>
                {NIVEL_LABEL[n]}
              </button>
            ))}
          </div>
          <label className="mt-2 flex items-center justify-between rounded-xl border border-border bg-card px-3 py-2 text-[11px] font-semibold text-foreground">
            🚫 Passagem bloqueada?
            <input type="checkbox" checked={bloq} onChange={(e) => setBloq(e.target.checked)} />
          </label>
        </>
      )}
      <Label>O que está acontecendo?</Label>
      <textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={2}
        placeholder={cat === "alagamento" ? "Ex.: idosa ilhada, água entrando nas casas" : "Ex.: entulho jogado dentro do canal"}
        className="mt-1 w-full resize-none rounded-xl border border-border bg-card px-2 py-1.5 text-[11px] text-foreground outline-none" />
      <Label>Foto</Label>
      <div className="mt-1 flex h-16 items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted text-[10px] text-muted-foreground">
        📷 Tirar foto do local
      </div>
      <Label>Localização</Label>
      <div className="mt-1 rounded-xl border border-border bg-card px-3 py-2 text-[11px] text-foreground">
        📍 Detectada pelo GPS · Belém/PA
      </div>
      <div className="mt-3 rounded-xl border border-border bg-muted px-2.5 py-2 text-[10px] text-foreground">
        <div className="flex items-center justify-between">
          <span className="font-bold">🤖 Vai para:</span>
          <span className="rounded-full px-1.5 py-0.5 text-[8px] font-bold text-white" style={{ background: PRIORIDADE_LABEL[tri.prioridade].cor }}>
            {PRIORIDADE_LABEL[tri.prioridade].label}
          </span>
        </div>
        <div className="mt-0.5 font-semibold">{tri.orgao}</div>
        {tri.area_risco && <div className="text-muted-foreground">📍 Área de risco: {tri.area_risco}</div>}
      </div>
      <button onClick={publicar} className="mt-3 rounded-xl py-2.5 text-[12px] font-bold text-primary-foreground" style={{ background: "var(--primary)" }}>
        Publicar no mapa
      </button>
      <p className="mt-2 text-center text-[9px] text-muted-foreground">Também dá para denunciar por WhatsApp ou áudio.</p>
    </div>
  );
}

function FeedScreen() {
  const { lista, votos } = useOcorrencias();
  return (
    <div className="flex h-full flex-col overflow-y-auto px-3 py-2">
      <div className="flex items-center justify-between">
        <h3 className="text-[14px] font-bold text-foreground">Perto de você</h3>
        <span className="rounded-full bg-ink px-2 py-0.5 text-[8px] font-bold uppercase text-background">Dados simulados</span>
      </div>
      <div className="mt-2 space-y-2">
        {lista.map((o) => (
          <div key={o.id} className="rounded-2xl border border-border bg-card p-2.5">
            <div className="flex items-center gap-1.5">
              <span className="rounded-full px-1.5 py-0.5 text-[8px] font-bold uppercase text-white" style={{ background: CATEGORIAS[o.categoria].color }}>
                {CATEGORIAS[o.categoria].label}
              </span>
              <span className="text-[9px] text-muted-foreground">{o.tempo} · {ORIGEM_LABEL[o.origem]}</span>
            </div>
            <div className="mt-1 text-[12px] font-bold leading-tight text-foreground">{o.titulo}</div>
            <div className="text-[10px] text-muted-foreground">{o.bairro} · {STATUS_LABEL[o.status]}</div>
            <div className="mt-1.5 flex items-center justify-between">
              <span className="text-[10px] text-foreground"><b>{o.ainda}%</b> ainda está · {o.confirmacoes}</span>
              <div className="flex gap-1">
                <button disabled={!!votos[o.id]} onClick={() => votar(o.id, "ainda")}
                  className="rounded-md px-2 py-1 text-[9px] font-bold text-primary-foreground disabled:opacity-50" style={{ background: "var(--primary)" }}>✓</button>
                <button disabled={!!votos[o.id]} onClick={() => votar(o.id, "resolveu")}
                  className="rounded-md border border-border px-2 py-1 text-[9px] font-bold text-foreground disabled:opacity-50">✗</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
