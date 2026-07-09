import { CATEGORIAS, PINS, type Categoria } from "@/lib/mock-data";
import { useState } from "react";

type Tab = "mapa" | "criar" | "feed" | "painel";

export function PhoneMockup({
  initialTab = "mapa",
  compact = false,
}: {
  initialTab?: Tab;
  compact?: boolean;
}) {
  const [tab, setTab] = useState<Tab>(initialTab);
  const [selectedPin, setSelectedPin] = useState<string | null>("p1");

  return (
    <div
      className={`relative mx-auto ${
        compact ? "w-[280px]" : "w-[320px]"
      } aspect-[9/19.5] rounded-[42px] border-[10px] border-ink bg-ink pin-shadow`}
      style={{ borderColor: "var(--ink)" }}
    >
      {/* notch */}
      <div className="absolute left-1/2 top-0 z-20 h-6 w-32 -translate-x-1/2 rounded-b-2xl bg-ink" />

      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[32px] bg-background">
        {/* status bar */}
        <div className="flex items-center justify-between px-5 pt-3 pb-1 text-[10px] font-semibold text-foreground">
          <span>9:41</span>
          <span className="flex items-center gap-1">
            <span>●●●●</span>
            <span>􀋨</span>
          </span>
        </div>

        <div className="flex-1 overflow-hidden">
          {tab === "mapa" && (
            <MapaScreen selectedPin={selectedPin} setSelectedPin={setSelectedPin} />
          )}
          {tab === "criar" && <CriarScreen />}
          {tab === "feed" && <FeedScreen />}
          {tab === "painel" && <PainelScreen />}
        </div>

        {/* bottom nav */}
        <nav className="grid grid-cols-4 border-t border-border bg-card">
          <TabButton icon="🗺️" label="Mapa" active={tab === "mapa"} onClick={() => setTab("mapa")} />
          <TabButton icon="＋" label="Criar" active={tab === "criar"} onClick={() => setTab("criar")} big />
          <TabButton icon="💬" label="Feed" active={tab === "feed"} onClick={() => setTab("feed")} />
          <TabButton icon="📊" label="Painel" active={tab === "painel"} onClick={() => setTab("painel")} />
        </nav>
      </div>
    </div>
  );
}

function TabButton({
  icon,
  label,
  active,
  onClick,
  big,
}: {
  icon: string;
  label: string;
  active: boolean;
  onClick: () => void;
  big?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-0.5 py-2 text-[10px] font-semibold transition-colors ${
        active ? "text-primary" : "text-muted-foreground"
      }`}
    >
      <span
        className={`flex items-center justify-center ${
          big ? "h-8 w-8 rounded-full text-lg text-primary-foreground" : "text-base"
        }`}
        style={big ? { background: "var(--primary)" } : undefined}
      >
        {icon}
      </span>
      <span>{label}</span>
    </button>
  );
}

/* ---------- MAPA ---------- */
function MapaScreen({
  selectedPin,
  setSelectedPin,
}: {
  selectedPin: string | null;
  setSelectedPin: (id: string | null) => void;
}) {
  const sel = PINS.find((p) => p.id === selectedPin);
  return (
    <div className="relative flex h-full w-full flex-col">
      <div className="flex items-center gap-2 px-3 py-2">
        <div className="flex-1 rounded-full border border-border bg-card px-3 py-1.5 text-[11px] text-muted-foreground">
          🔍 Buscar em Belém
        </div>
        <button className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-sm">
          ⚙
        </button>
      </div>

      {/* Map surface */}
      <div className="relative flex-1 overflow-hidden">
        <div className="absolute inset-0" style={{
          background:
            "linear-gradient(160deg, oklch(0.9 0.03 195) 0%, oklch(0.94 0.04 155) 60%, oklch(0.88 0.05 195) 100%)",
        }} />
        {/* rio */}
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M-5 85 Q 25 70 45 82 T 105 78 L 105 110 L -5 110 Z" fill="oklch(0.55 0.08 220 / 0.35)" />
          <path d="M-5 82 Q 25 67 45 79 T 105 75" fill="none" stroke="oklch(0.42 0.09 195 / 0.4)" strokeWidth="0.5" />
          {/* streets */}
          <path d="M 0 30 L 100 35" stroke="oklch(1 0 0 / 0.5)" strokeWidth="0.6" />
          <path d="M 0 50 L 100 48" stroke="oklch(1 0 0 / 0.5)" strokeWidth="0.6" />
          <path d="M 0 65 L 100 68" stroke="oklch(1 0 0 / 0.4)" strokeWidth="0.5" />
          <path d="M 25 0 L 30 100" stroke="oklch(1 0 0 / 0.4)" strokeWidth="0.5" />
          <path d="M 55 0 L 60 100" stroke="oklch(1 0 0 / 0.5)" strokeWidth="0.6" />
          <path d="M 80 0 L 78 100" stroke="oklch(1 0 0 / 0.4)" strokeWidth="0.5" />
        </svg>

        {/* pins */}
        {PINS.map((p) => (
          <button
            key={p.id}
            onClick={() => setSelectedPin(p.id === selectedPin ? null : p.id)}
            className="absolute -translate-x-1/2 -translate-y-full"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          >
            <MapPin categoria={p.categoria} pulse={p.id === selectedPin} />
          </button>
        ))}

        {/* legend */}
        <div className="absolute left-2 top-2 flex flex-col gap-1 rounded-lg bg-card/90 p-1.5 backdrop-blur">
          {(Object.entries(CATEGORIAS) as [Categoria, (typeof CATEGORIAS)[Categoria]][]).map(
            ([k, v]) => (
              <div key={k} className="flex items-center gap-1.5 text-[9px] font-semibold">
                <span className="h-2 w-2 rounded-full" style={{ background: v.color }} />
                <span className="text-foreground">{v.label}</span>
              </div>
            ),
          )}
        </div>
      </div>

      {/* selected card */}
      {sel && (
        <div className="mx-3 mb-2 rounded-2xl border border-border bg-card p-3 shadow-lg">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-1.5">
                <span
                  className="rounded-full px-1.5 py-0.5 text-[8px] font-bold uppercase text-white"
                  style={{ background: CATEGORIAS[sel.categoria].color }}
                >
                  {CATEGORIAS[sel.categoria].label}
                </span>
                <span className="text-[9px] text-muted-foreground">{sel.tempo}</span>
              </div>
              <h4 className="mt-1 text-[12px] font-bold leading-tight text-foreground">
                {sel.titulo}
              </h4>
              <p className="text-[10px] text-muted-foreground">{sel.local}</p>
            </div>
            <div className="text-right">
              <div className="text-[16px] font-bold text-foreground">{sel.ainda}%</div>
              <div className="text-[8px] font-semibold text-muted-foreground">
                dizem que<br />ainda está
              </div>
            </div>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            <button
              className="rounded-lg py-1.5 text-[10px] font-bold text-primary-foreground"
              style={{ background: "var(--primary)" }}
            >
              ✓ Ainda está
            </button>
            <button className="rounded-lg border border-border bg-background py-1.5 text-[10px] font-bold text-foreground">
              ✗ Já resolveu
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function MapPin({ categoria, pulse }: { categoria: Categoria; pulse?: boolean }) {
  const c = CATEGORIAS[categoria].color;
  return (
    <div className="relative">
      {pulse && (
        <span
          className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full opacity-60"
          style={{ background: c }}
        />
      )}
      <svg width="26" height="34" viewBox="0 0 26 34" className="pin-shadow relative">
        <path
          d="M13 0 C 5.8 0 0 5.8 0 13 C 0 22 13 34 13 34 C 13 34 26 22 26 13 C 26 5.8 20.2 0 13 0 Z"
          fill={c}
        />
        <circle cx="13" cy="13" r="5" fill="white" />
      </svg>
    </div>
  );
}

/* ---------- CRIAR ---------- */
function CriarScreen() {
  const [cat, setCat] = useState<Categoria>("saude");
  return (
    <div className="flex h-full flex-col overflow-y-auto px-4 py-3">
      <h3 className="text-[15px] font-bold text-foreground">Nova reclamação</h3>
      <p className="text-[10px] text-muted-foreground">
        Vai levar 30 segundos. Você ajuda a cidade toda.
      </p>

      <div className="mt-3 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
        Categoria
      </div>
      <div className="mt-1 grid grid-cols-3 gap-1.5">
        {(Object.entries(CATEGORIAS) as [Categoria, (typeof CATEGORIAS)[Categoria]][]).map(
          ([k, v]) => (
            <button
              key={k}
              onClick={() => setCat(k)}
              className={`flex flex-col items-center gap-1 rounded-xl border-2 p-2 text-[9px] font-semibold transition ${
                cat === k
                  ? "border-transparent text-white"
                  : "border-border bg-card text-foreground"
              }`}
              style={cat === k ? { background: v.color } : undefined}
            >
              <span className="text-lg">{v.emoji}</span>
              {v.label}
            </button>
          ),
        )}
      </div>

      <div className="mt-3 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
        Foto
      </div>
      <div className="mt-1 flex h-24 items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted text-[10px] text-muted-foreground">
        📷 Tirar foto do local
      </div>

      <div className="mt-3 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
        Localização
      </div>
      <div className="mt-1 flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2">
        <span className="text-base">📍</span>
        <div>
          <div className="text-[11px] font-semibold text-foreground">UPA da Sacramenta</div>
          <div className="text-[9px] text-muted-foreground">Av. Pedro Álvares Cabral · Sacramenta</div>
        </div>
      </div>

      <div className="mt-3 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
        O que está acontecendo?
      </div>
      <div className="mt-1 rounded-xl border border-border bg-card p-2 text-[10px] text-foreground">
        Cheguei com minha mãe com febre. Farmácia sem dipirona injetável há 3 dias, mandaram
        comprar por fora.
      </div>

      <button
        className="mt-4 rounded-xl py-3 text-[12px] font-bold text-primary-foreground"
        style={{ background: "var(--primary)" }}
      >
        Publicar reclamação
      </button>
    </div>
  );
}

/* ---------- FEED ---------- */
function FeedScreen() {
  return (
    <div className="flex h-full flex-col overflow-y-auto">
      <div className="px-4 pt-2">
        <h3 className="text-[15px] font-bold text-foreground">Perto de você</h3>
        <p className="text-[10px] text-muted-foreground">
          Confirme se o problema ainda está acontecendo
        </p>
      </div>
      <div className="mt-2 flex flex-col gap-2 px-3 pb-3">
        {PINS.slice(0, 5).map((p) => (
          <div key={p.id} className="rounded-2xl border border-border bg-card p-3">
            <div className="flex items-center gap-2">
              <span
                className="flex h-7 w-7 items-center justify-center rounded-full text-sm"
                style={{ background: CATEGORIAS[p.categoria].color + "22" }}
              >
                {CATEGORIAS[p.categoria].emoji}
              </span>
              <div className="flex-1">
                <div className="text-[11px] font-bold leading-tight text-foreground">
                  {p.titulo}
                </div>
                <div className="text-[9px] text-muted-foreground">
                  {p.local} · {p.tempo}
                </div>
              </div>
              {p.status === "em_resposta" && (
                <span
                  className="rounded-full px-1.5 py-0.5 text-[8px] font-bold text-white"
                  style={{ background: "var(--accent)" }}
                >
                  Respondendo
                </span>
              )}
              {p.status === "resolvido" && (
                <span
                  className="rounded-full px-1.5 py-0.5 text-[8px] font-bold text-white"
                  style={{ background: "var(--ambiente)" }}
                >
                  Resolvido
                </span>
              )}
            </div>
            <p className="mt-1.5 text-[10px] leading-snug text-foreground">{p.descricao}</p>
            <div className="mt-2 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[9px] text-muted-foreground">
                <span>👥 {p.confirmacoes} confirmações</span>
                <span>·</span>
                <span className="font-semibold" style={{ color: "var(--saude)" }}>
                  {p.ainda}% ainda
                </span>
              </div>
              <button
                className="rounded-full px-2.5 py-1 text-[9px] font-bold text-primary-foreground"
                style={{ background: "var(--primary)" }}
              >
                Ainda está
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- PAINEL (dashboard gestor) ---------- */
function PainelScreen() {
  const total = PINS.length;
  const abertos = PINS.filter((p) => p.status === "aberto").length;
  const resp = PINS.filter((p) => p.status === "em_resposta").length;
  return (
    <div className="flex h-full flex-col overflow-y-auto bg-muted/40 px-3 py-3">
      <div className="rounded-xl bg-ink px-3 py-2 text-[10px] font-semibold text-background/80">
        Visão gestor · Instituto Diretrizes
      </div>

      <div className="mt-2 grid grid-cols-3 gap-1.5">
        <Stat label="Alertas hoje" value={total} tint="var(--primary)" />
        <Stat label="Abertos" value={abertos} tint="var(--saude)" />
        <Stat label="Respondendo" value={resp} tint="var(--accent)" />
      </div>

      <div className="mt-3 rounded-xl border border-border bg-card p-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[11px] font-bold text-foreground">Bairros mais críticos</span>
          <span className="text-[9px] text-muted-foreground">7 dias</span>
        </div>
        <div className="space-y-1.5">
          {[
            { b: "Guamá", v: 47, pct: 100 },
            { b: "Sacramenta", v: 33, pct: 70 },
            { b: "Terra Firme", v: 29, pct: 62 },
            { b: "Pedreira", v: 21, pct: 45 },
          ].map((r) => (
            <div key={r.b}>
              <div className="flex items-center justify-between text-[10px] font-semibold text-foreground">
                <span>{r.b}</span>
                <span>{r.v}</span>
              </div>
              <div className="mt-0.5 h-1.5 rounded-full bg-muted">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${r.pct}%`, background: "var(--primary)" }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2 rounded-xl border border-border bg-card p-3">
        <div className="text-[11px] font-bold text-foreground">Falta de medicamento — recorrente</div>
        <div className="mt-0.5 text-[9px] text-muted-foreground">
          UPA da Sacramenta · 47 confirmações
        </div>
        <div className="mt-2 flex gap-1.5">
          <button
            className="flex-1 rounded-lg py-1.5 text-[10px] font-bold text-primary-foreground"
            style={{ background: "var(--primary)" }}
          >
            Responder publicamente
          </button>
          <button className="rounded-lg border border-border bg-background px-2 py-1.5 text-[10px]">
            ⋯
          </button>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, tint }: { label: string; value: number; tint: string }) {
  return (
    <div className="rounded-xl bg-card p-2">
      <div className="text-[9px] font-semibold text-muted-foreground">{label}</div>
      <div className="mt-0.5 text-[18px] font-bold leading-none" style={{ color: tint }}>
        {value}
      </div>
    </div>
  );
}
