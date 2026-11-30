import { createFileRoute, Link } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";
import { PhoneMockup } from "@/components/PhoneMockup";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Espia Só · Alagamento e lixo em Belém, no mapa e no órgão certo" },
      {
        name: "description",
        content:
          "Mapa colaborativo de alagamentos e lixo em canais de Belém. Denúncia por app, WhatsApp ou áudio, triagem automática, cruzamento com áreas de risco e painel público de resposta.",
      },
      { property: "og:title", content: "Espia Só · Se todo mundo vê, alguém tem que resolver." },
      {
        property: "og:description",
        content: "Alagamento e lixo em Belém, no mapa e no órgão certo. Hackathon DiBB 2026.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <Problema />
      <DemoSection />
      <Modelo />
      <Fechamento />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
          <a href="#problema" className="hover:text-foreground">Problema</a>
          <a href="#demo" className="hover:text-foreground">Como funciona</a>
          <a href="#modelo" className="hover:text-foreground">Modelo</a>
          <Link to="/painel" className="hover:text-foreground">Painel público</Link>
        </nav>
        <Link
          to="/demo"
          className="rounded-full px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-90"
          style={{ background: "var(--primary)" }}
        >
          Ver demo →
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="mesh-bg relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <span
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: "var(--alagamento)" }}
            />
            Belém do Pará · Hackathon DiBB 2026
          </span>

          <h1 className="mt-5 font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-foreground md:text-6xl">
            Alagou? Tem lixo no canal?{" "}
            <span
              className="rounded-md px-2"
              style={{ background: "var(--accent)", color: "var(--ink)" }}
            >
              Espia só.
            </span>
          </h1>

          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
            Mapa colaborativo de <b className="text-foreground">alagamentos</b> e{" "}
            <b className="text-foreground">lixo em canais e igarapés</b> de Belém. O cidadão denuncia
            pelo app, WhatsApp ou áudio; a vizinhança confirma; a triagem cruza com as áreas de
            risco e encaminha ao órgão certo, que responde em público.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/demo"
              className="rounded-full px-5 py-3 text-sm font-bold text-primary-foreground shadow-md transition hover:-translate-y-0.5"
              style={{ background: "var(--primary)" }}
            >
              Abrir demo interativa
            </Link>
            <a
              href="#problema"
              className="rounded-full border border-border bg-card px-5 py-3 text-sm font-bold text-foreground transition hover:bg-muted"
            >
              Entender o problema
            </a>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-6">
            {[
              { v: "3", l: "canais: app, WhatsApp e áudio" },
              { v: "4", l: "órgãos no mesmo mapa" },
              { v: "1", l: "painel público de resposta" },
            ].map((s) => (
              <div key={s.l}>
                <dt className="font-display text-2xl font-bold text-foreground">{s.v}</dt>
                <dd className="text-xs text-muted-foreground">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative flex justify-center">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 blur-3xl"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, oklch(0.42 0.09 195 / 0.35), transparent 60%)",
            }}
          />
          <PhoneMockup initialTab="mapa" />
        </div>
      </div>
    </section>
  );
}

function Problema() {
  const items = [
    {
      icon: "🧩",
      titulo: "Ninguém sabe para quem ligar",
      texto:
        "Alagamento é Defesa Civil ou Saneamento? Entulho no canal é coleta ou SEMMA? O cidadão desiste antes de reclamar.",
    },
    {
      icon: "🕶️",
      titulo: "Protocolo opaco",
      texto:
        "Cada denúncia vira um número de protocolo isolado, sem visibilidade para a vizinhança nem pressão por resposta.",
    },
    {
      icon: "📍",
      titulo: "Ninguém cruza com o risco",
      texto:
        "As denúncias não são cruzadas com as áreas de risco e os canais. Não dá para ver que o mesmo trecho alaga toda maré alta.",
    },
  ];
  return (
    <section id="problema" className="border-y border-border bg-card">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="max-w-2xl font-display text-3xl font-bold tracking-tight md:text-4xl">
          Hoje, reclamar sobre serviço público em Belém é{" "}
          <span style={{ color: "var(--risco)" }}>reclamar no vazio</span>.
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {items.map((i) => (
            <div
              key={i.titulo}
              className="rounded-2xl border border-border bg-background p-6 transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="text-3xl">{i.icon}</div>
              <h3 className="mt-4 font-display text-lg font-bold">{i.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{i.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DemoSection() {
  const steps = [
    {
      n: "01",
      cor: "var(--alagamento)",
      titulo: "Cidadão denuncia do jeito que já usa",
      texto: "App, mensagem ou áudio no WhatsApp. Foto, localização e nível da água em 30 segundos.",
    },
    {
      n: "02",
      cor: "var(--accent)",
      titulo: "Triagem automática",
      texto: "Classifica, junta denúncias repetidas, cruza com as áreas de risco e encaminha ao órgão certo com prioridade.",
    },
    {
      n: "03",
      cor: "var(--lixo)",
      titulo: "Vizinhança confirma",
      texto: "“Ainda está alagado?” A confirmação mantém o mapa atualizado e mostra a gravidade real.",
    },
    {
      n: "04",
      cor: "var(--primary)",
      titulo: "Órgão responde em público",
      texto: "Status e tempo de resposta de cada órgão ficam no painel público, bairro por bairro.",
    },
  ];
  return (
    <section id="demo" className="relative">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--primary)" }}>
            Como funciona
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
            Um ciclo simples que transforma reclamação individual em{" "}
            <span style={{ color: "var(--primary)" }}>pressão coletiva</span>.
          </h2>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-2 md:items-center">
          <ol className="space-y-5">
            {steps.map((s) => (
              <li
                key={s.n}
                className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm"
              >
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold text-white"
                  style={{ background: s.cor }}
                >
                  {s.n}
                </div>
                <div>
                  <h4 className="font-display text-base font-bold text-foreground">{s.titulo}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.texto}</p>
                </div>
              </li>
            ))}
            <Link
              to="/demo"
              className="mt-2 inline-flex rounded-full px-5 py-3 text-sm font-bold text-primary-foreground shadow"
              style={{ background: "var(--primary)" }}
            >
              Abrir protótipo →
            </Link>
          </ol>

          <div className="flex justify-center">
            <PhoneMockup initialTab="feed" compact />
          </div>
        </div>
      </div>
    </section>
  );
}

function Modelo() {
  return (
    <section id="modelo" className="border-y border-border" style={{ background: "var(--ink)" }}>
      <div className="mx-auto max-w-6xl px-5 py-24 text-background">
        <div className="grid gap-10 md:grid-cols-[1.1fr_1fr]">
          <div>
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              Modelo de negócio
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold leading-tight md:text-4xl text-background">
              Grátis para o cidadão.{" "}
              <span style={{ color: "var(--accent)" }}>Assinatura</span> para quem precisa responder.
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-background/70">
              SaaS B2G + B2B, no espírito do Reclame Aqui. O mapa e o painel são públicos: a
              denúncia já está no ar antes da resposta. A assinatura entrega alertas em tempo real
              por área de risco, fila priorizada, painel de gestão por bairro, canal oficial de
              resposta e exportação de dados geográficos para planejamento de drenagem.
            </p>
          </div>

          <div className="grid gap-3">
            {[
              { t: "Prefeituras e secretarias", d: "Saneamento, Defesa Civil, limpeza urbana e meio ambiente: fila única e priorizada." },
              { t: "Concessionárias de resíduos e saneamento", d: "Prova de serviço por bairro e alerta antes da reclamação virar notícia." },
              { t: "Seguradoras e empresas com ESG regional", d: "Dados de alagamento por rua para risco e investimento social." },
              { t: "Pesquisa e Defesa Civil", d: "Série histórica colaborativa de pontos de alagamento para modelos de risco." },
            ].map((c) => (
              <div
                key={c.t}
                className="rounded-2xl border border-background/10 bg-background/5 p-4 backdrop-blur"
              >
                <div className="font-display text-sm font-bold text-background">{c.t}</div>
                <div className="mt-1 text-xs text-background/60">{c.d}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[
            { t: "Diferencial 1", h: "Geo de verdade", d: "Denúncias cruzadas com áreas de risco, canais e bacias. Feito por quem trabalha com cartografia." },
            { t: "Diferencial 2", h: "Inclusão pelo WhatsApp", d: "Áudio e texto no aplicativo que a periferia e as ilhas já usam, sem instalar nada." },
            { t: "Diferencial 3", h: "Triagem e transparência", d: "Encaminha ao órgão certo com prioridade e mostra em público quem respondeu." },
          ].map((d) => (
            <div key={d.t} className="rounded-2xl border border-background/10 bg-background/5 p-5">
              <div
                className="text-[10px] font-bold uppercase tracking-widest"
                style={{ color: "var(--accent)" }}
              >
                {d.t}
              </div>
              <div className="mt-1 font-display text-base font-bold text-background">{d.h}</div>
              <p className="mt-2 text-xs leading-relaxed text-background/70">{d.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Fechamento() {
  return (
    <section className="mesh-bg">
      <div className="mx-auto max-w-4xl px-5 py-24 text-center">
        <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
          Se todo mundo vê,{" "}
          <span style={{ color: "var(--primary)" }}>alguém tem que resolver</span>.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
          Começamos por alagamento e lixo, os problemas que mais marcam o inverno amazônico em
          Belém. Próximas verticais: saneamento e água, saúde e assistência social.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/demo"
            className="rounded-full px-6 py-3 text-sm font-bold text-primary-foreground shadow-lg"
            style={{ background: "var(--primary)" }}
          >
            Ver a demo completa
          </Link>
          <Link
            to="/painel"
            className="rounded-full border border-border bg-card px-6 py-3 text-sm font-bold text-foreground shadow"
          >
            Abrir painel público
          </Link>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-xs text-muted-foreground">
        <Logo />
        <span>
          Protótipo · Hackathon DiBB 2026 · Belém do Pará · dados simulados na demo
        </span>
      </div>
    </footer>
  );
}
