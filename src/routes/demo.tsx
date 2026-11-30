import { createFileRoute, Link } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";
import { PhoneMockup } from "@/components/PhoneMockup";
import { MapaReal } from "@/components/MapaReal";
import { useState } from "react";

export const Route = createFileRoute("/demo")({
  head: () => ({
    meta: [
      { title: "Demo interativa · Espia Só" },
      {
        name: "description",
        content:
          "Protótipo navegável do Espia Só: mapa, criar reclamação, feed comunitário e painel de gestão.",
      },
      { property: "og:title", content: "Demo interativa · Espia Só" },
      {
        property: "og:description",
        content: "Explore as 4 telas do Espia Só em um mockup de celular.",
      },
    ],
  }),
  component: Demo,
});

function Demo() {
  const [cheia, setCheia] = useState(false);
  return (
    <div className="mesh-bg min-h-screen">
      {cheia && (
        <div className="fixed inset-0 z-[2000] bg-background">
          <MapaReal />
          <button onClick={() => setCheia(false)} className="absolute bottom-6 left-1/2 z-[2100] -translate-x-1/2 rounded-full bg-ink px-5 py-2 text-sm font-bold text-background shadow-lg">
            ✕ Sair da tela cheia
          </button>
        </div>
      )}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Logo />
        <Link
          to="/"
          className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted"
        >
          ← Voltar
        </Link>
      </header>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-20 pt-6 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
        <div className="order-2 lg:order-1">
          <span
            className="text-xs font-bold uppercase tracking-widest"
            style={{ color: "var(--primary)" }}
          >
            Protótipo interativo
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold leading-tight md:text-5xl">
            Toque na barra de baixo para explorar as{" "}
            <span style={{ color: "var(--primary)" }}>4 telas</span> do app.
          </h1>
          <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
            <Item n="🗺️" t="Mapa" d="PINs coloridos por categoria. Toque em um pin para ver a % da comunidade que diz que o problema ainda persiste." />
            <Item n="＋" t="Criar" d="Foto + localização automática + categoria. 30 segundos." />
            <Item n="💬" t="Feed" d="Reclamações próximas com botão de confirmação em tempo real." />
            
          </ul>
        </div>

        <div className="order-1 flex justify-center lg:order-2">
          <div className="flex flex-col items-center gap-4">
            <PhoneMockup initialTab="mapa" />
            <button onClick={() => setCheia(true)} className="rounded-full px-5 py-2 text-sm font-bold text-primary-foreground shadow" style={{ background: "var(--primary)" }}>
              ⛶ Ver em tela cheia
            </button>
          </div>
        </div>

        <aside className="order-3 rounded-3xl border border-border bg-card p-5 shadow-sm">
          <div
            className="text-[10px] font-bold uppercase tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            Dados fictícios para pitch
          </div>
          <p className="mt-2 text-sm leading-relaxed text-foreground">
            Todas as reclamações, endereços e nomes são simulados. Representam o tipo de
            situação real relatada em Belém — falta de medicamento em UPA, CRAS fechado sem
            aviso, óleo em igarapé.
          </p>
          <div className="mt-4 rounded-2xl bg-ink p-4 text-background">
            <div className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
              Métrica-chave
            </div>
            <div className="mt-1 font-display text-3xl font-bold">89%</div>
            <div className="text-xs text-background/70">
              da comunidade confirmou que a falta de dipirona na UPA da Sacramenta{" "}
              <b className="text-background">ainda persiste</b>.
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Item({ n, t, d }: { n: string; t: string; d: string }) {
  return (
    <li className="flex gap-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-card text-base shadow-sm">
        {n}
      </span>
      <div>
        <div className="text-sm font-bold text-foreground">{t}</div>
        <div className="text-xs">{d}</div>
      </div>
    </li>
  );
}
