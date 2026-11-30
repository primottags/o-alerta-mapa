import { createFileRoute, Link } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";
import { PhoneMockup } from "@/components/PhoneMockup";
import { MapaReal } from "@/components/MapaReal";
import { WhatsAppSim } from "@/components/WhatsAppSim";
import { useState } from "react";

export const Route = createFileRoute("/demo")({
  head: () => ({
    meta: [
      { title: "Demo interativa · Espia Só" },
      {
        name: "description",
        content:
          "Protótipo navegável do Espia Só: mapa de alagamentos e lixo em Belém, denúncia por app ou WhatsApp, triagem automática e painel público.",
      },
      { property: "og:title", content: "Demo interativa · Espia Só" },
      {
        property: "og:description",
        content: "Denuncie um alagamento por WhatsApp e veja a triagem automática encaminhar para o órgão certo.",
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
            Alagamento e lixo em Belém,{" "}
            <span style={{ color: "var(--primary)" }}>no mapa e no órgão certo</span>.
          </h1>
          <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
            <Item n="🗺️" t="Mapa" d="Pins de alagamento e lixo sobre áreas de risco e canais. Toque em um pin para confirmar se o problema ainda está lá." />
            <Item n="＋" t="Denunciar" d="Categoria, nível da água, foto e GPS. A triagem mostra na hora para qual órgão vai." />
            <Item n="💬" t="Feed" d="Denúncias próximas com confirmação da vizinhança em tempo real." />
            <Item n="📊" t="Painel público" d="Fila priorizada, tempo de resposta por órgão e bairros críticos." />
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
            Todas as denúncias, autores e protocolos são simulados. Representam situações
            típicas de Belém no inverno amazônico: canal transbordando com a maré, bueiro
            entupido, entulho jogado em igarapé. As áreas de risco e os canais são traçados
            ilustrativos.
          </p>
          <div className="mt-4 rounded-2xl bg-ink p-4 text-background">
            <div className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
              Métrica-chave
            </div>
            <div className="mt-1 font-display text-3xl font-bold">94%</div>
            <div className="text-xs text-background/70">
              dos vizinhos confirmaram que a Estrada Nova, no Condor,{" "}
              <b className="text-background">continua alagada</b>, com água na cintura.
            </div>
          </div>
          <Link to="/painel" className="mt-4 flex items-center justify-between rounded-2xl border border-border bg-background px-4 py-3 text-sm font-bold text-foreground hover:bg-muted">
            📊 Abrir painel público <span>→</span>
          </Link>
        </aside>
      </div>

      <section className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 lg:grid-cols-[1fr_auto]">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--primary)" }}>
              Sem baixar app
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold leading-tight md:text-4xl">
              Denúncia por <span style={{ color: "#00a884" }}>WhatsApp</span> ou áudio.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Muita gente nas baixadas e nas ilhas não vai instalar mais um app, mas manda áudio no
              WhatsApp todo dia. O Espia Só recebe texto ou áudio, transcreve e faz a triagem:
            </p>
            <ul className="mt-4 space-y-2 text-sm text-foreground">
              <li>🏷️ <b>Classifica</b> o problema (alagamento ou lixo) e lê o nível da água e se a rua está bloqueada.</li>
              <li>📍 <b>Cruza com o mapa de risco</b> e com as denúncias que já existem por perto.</li>
              <li>🔁 <b>Junta duplicadas</b>: a segunda denúncia vira confirmação, não um pin a mais.</li>
              <li>🏛️ <b>Encaminha</b> ao órgão certo (Defesa Civil, Saneamento, Limpeza Urbana ou SEMMA) com prioridade.</li>
            </ul>
            <p className="mt-4 text-xs text-muted-foreground">
              Na demo, a triagem usa regras transparentes. Na versão final, um modelo de linguagem lê o texto e a transcrição do áudio, e um modelo de visão lê a foto.
            </p>
            <p className="mt-2 text-xs font-semibold text-foreground">
              Experimente: toque no 💡 exemplo e envie, ou toque no 🎙️ para mandar um áudio. A denúncia aparece no mapa acima.
            </p>
          </div>
          <div className="flex justify-center">
            <WhatsAppSim />
          </div>
        </div>
      </section>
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
