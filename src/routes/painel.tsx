import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { Logo } from "@/components/Logo";
import { MapaReal } from "@/components/MapaReal";
import { areaDeRisco } from "@/lib/geo";
import {
  CATEGORIAS,
  NIVEL_LABEL,
  OCORRENCIAS,
  STATUS_LABEL,
  type Ocorrencia,
} from "@/lib/mock-data";
import { useOcorrencias } from "@/lib/ocorrencias-store";
import { PRIORIDADE_LABEL, triar } from "@/lib/triagem";

export const Route = createFileRoute("/painel")({
  head: () => ({
    meta: [
      { title: "Painel público · Espia Só" },
      {
        name: "description",
        content:
          "Transparência das denúncias de alagamento e lixo em Belém: fila priorizada, desempenho por órgão e bairros críticos.",
      },
      { property: "og:title", content: "Painel público · Espia Só" },
      {
        property: "og:description",
        content: "Quem está respondendo, quanto tempo leva e onde a situação é mais crítica.",
      },
    ],
  }),
  component: Painel,
});

// Referência fixa para a demo não "envelhecer" até o dia do pitch.
const REF = Math.max(...OCORRENCIAS.map((o) => new Date(o.criada_em).getTime())) + 3600_000;

function horasAberta(o: Ocorrencia) {
  const ini = new Date(o.criada_em).getTime();
  const fim =
    o.status === "resolvida" ? new Date(o.historico.at(-1)!.data).getTime() : Math.max(REF, ini);
  return Math.max(0, (fim - ini) / 3600_000);
}

function fmtHoras(h: number) {
  if (h < 1) return "< 1 h";
  if (h < 48) return `${Math.round(h)} h`;
  return `${(h / 24).toFixed(1).replace(".", ",")} dias`;
}

function textoParaTriagem(o: Ocorrencia) {
  const agua = o.nivel_agua
    ? ` agua no ${o.nivel_agua}${o.passagem_bloqueada ? " nao da pra passar" : ""}`
    : "";
  return `${o.titulo} ${o.descricao}${agua}`;
}

function Painel() {
  const { lista, fonte } = useOcorrencias();

  const dados = useMemo(() => {
    const abertas = lista.filter((o) => o.status !== "resolvida");
    const comTriagem = abertas
      .map((o) => ({ o, t: triar(textoParaTriagem(o), [o.lat, o.lng], [], o.categoria) }))
      .sort((a, b) => b.t.pontos - a.t.pontos || b.o.confirmacoes - a.o.confirmacoes);

    const orgaos = new Map<
      string,
      { total: number; abertas: number; resolvidas: number; horas: number[] }
    >();
    for (const o of lista) {
      const g = orgaos.get(o.orgao_responsavel) ?? {
        total: 0,
        abertas: 0,
        resolvidas: 0,
        horas: [],
      };
      g.total++;
      if (o.status === "resolvida") g.resolvidas++;
      else g.abertas++;
      g.horas.push(horasAberta(o));
      orgaos.set(o.orgao_responsavel, g);
    }
    const porOrgao = [...orgaos.entries()]
      .map(([nome, g]) => ({
        nome,
        ...g,
        media: g.horas.reduce((a, b) => a + b, 0) / g.horas.length,
      }))
      .sort((a, b) => b.media - a.media);

    const bairros = new Map<
      string,
      { abertas: number; risco: number; confirmacoes: number; pontos: number }
    >();
    for (const { o, t } of comTriagem) {
      const b = bairros.get(o.bairro) ?? { abertas: 0, risco: 0, confirmacoes: 0, pontos: 0 };
      b.abertas++;
      if (t.area_risco) b.risco++;
      b.confirmacoes += o.confirmacoes;
      b.pontos += t.pontos;
      bairros.set(o.bairro, b);
    }
    const porBairro = [...bairros.entries()]
      .map(([nome, b]) => ({ nome, ...b }))
      .sort((a, b) => b.pontos - a.pontos);

    return {
      total: lista.length,
      abertas: abertas.length,
      resolvidas: lista.length - abertas.length,
      emRisco: lista.filter((o) => areaDeRisco(o.lat, o.lng)).length,
      altas: comTriagem.filter((x) => x.t.prioridade === "alta").length,
      viaWhats: lista.filter((o) => o.origem !== "app").length,
      fila: comTriagem,
      porOrgao,
      porBairro,
    };
  }, [lista]);

  const maxMedia = Math.max(...dados.porOrgao.map((o) => o.media), 1);
  const maxPts = Math.max(...dados.porBairro.map((b) => b.pontos), 1);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-[1000] border-b border-border/60 bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <Logo />
          <nav className="flex items-center gap-2 text-sm font-semibold">
            <Link
              to="/demo"
              className="rounded-full border border-border bg-card px-4 py-2 hover:bg-muted"
            >
              Demo
            </Link>
            <Link
              to="/"
              className="rounded-full border border-border bg-card px-4 py-2 hover:bg-muted"
            >
              Início
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10">
        <span
          className="text-xs font-bold uppercase tracking-widest"
          style={{ color: "var(--primary)" }}
        >
          Painel público · Belém
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
          Quem está respondendo, em quanto tempo e{" "}
          <span style={{ color: "var(--risco)" }}>onde é mais grave</span>.
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Visão aberta a qualquer cidadão. Gestores públicos têm a versão completa, com alertas e
          resposta direta.{" "}
          <b className="text-foreground">
            {fonte === "online"
              ? "Atualiza ao vivo. As denúncias de exemplo são simuladas."
              : "Dados simulados para a demo."}
          </b>
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-6">
          <Kpi v={dados.total} l="denúncias" />
          <Kpi v={dados.abertas} l="em aberto" />
          <Kpi v={dados.resolvidas} l="resolvidas" />
          <Kpi v={dados.altas} l="prioridade alta" cor="var(--risco)" />
          <Kpi
            v={`${Math.round((dados.emRisco / Math.max(dados.total, 1)) * 100)}%`}
            l="em área de risco"
          />
          <Kpi
            v={`${Math.round((dados.viaWhats / Math.max(dados.total, 1)) * 100)}%`}
            l="via WhatsApp/áudio"
          />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <section className="rounded-3xl border border-border bg-card p-5">
            <h2 className="font-display text-lg font-bold">Fila priorizada pela triagem</h2>
            <p className="text-xs text-muted-foreground">
              Ordem em que os órgãos deveriam atender: risco a pessoas, área de risco, nível da
              água, bloqueio e confirmações.
            </p>
            <ol className="mt-4 max-h-[460px] space-y-2 overflow-y-auto pr-1">
              {dados.fila.map(({ o, t }, i) => (
                <li
                  key={o.id}
                  className="flex gap-3 rounded-2xl border border-border bg-background p-3"
                >
                  <div className="font-display text-lg font-bold text-muted-foreground">
                    {i + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      <span
                        className="rounded-full px-2 py-0.5 font-bold text-white"
                        style={{ background: PRIORIDADE_LABEL[t.prioridade].cor }}
                      >
                        {PRIORIDADE_LABEL[t.prioridade].label}
                      </span>
                      <span
                        className="rounded-full px-2 py-0.5 font-bold text-white"
                        style={{ background: CATEGORIAS[o.categoria].color }}
                      >
                        {CATEGORIAS[o.categoria].emoji} {CATEGORIAS[o.categoria].label}
                      </span>
                      <span className="text-muted-foreground">
                        {STATUS_LABEL[o.status]} · há {fmtHoras(horasAberta(o))}
                      </span>
                    </div>
                    <div className="mt-1 text-sm font-bold">{o.titulo}</div>
                    <div className="text-xs text-muted-foreground">
                      {o.bairro} · {o.orgao_responsavel}
                      {o.nivel_agua ? ` · 💧 ${NIVEL_LABEL[o.nivel_agua]}` : ""}
                      {t.area_risco ? ` · 📍 ${t.area_risco}` : ""}
                    </div>
                  </div>
                  <div className="text-right text-xs">
                    <div className="font-bold">{o.confirmacoes}</div>
                    <div className="text-muted-foreground">conf.</div>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <div className="space-y-6">
            <section className="rounded-3xl border border-border bg-card p-5">
              <h2 className="font-display text-lg font-bold">Tempo médio por órgão</h2>
              <p className="text-xs text-muted-foreground">
                Da denúncia até a resolução (ou até agora, se ainda aberta).
              </p>
              <div className="mt-4 space-y-3">
                {dados.porOrgao.map((g) => (
                  <div key={g.nome}>
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold">{g.nome}</span>
                      <span className="font-bold">{fmtHoras(g.media)}</span>
                    </div>
                    <div className="mt-1 h-2.5 rounded-full bg-muted">
                      <div
                        className="h-2.5 rounded-full"
                        style={{
                          width: `${(g.media / maxMedia) * 100}%`,
                          background: "var(--primary)",
                        }}
                      />
                    </div>
                    <div className="mt-0.5 text-[11px] text-muted-foreground">
                      {g.total} denúncias · {g.abertas} abertas · {g.resolvidas} resolvidas
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-border bg-card p-5">
              <h2 className="font-display text-lg font-bold">Bairros mais críticos agora</h2>
              <div className="mt-4 space-y-2.5">
                {dados.porBairro.slice(0, 7).map((b) => (
                  <div key={b.nome}>
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold">{b.nome}</span>
                      <span className="text-muted-foreground">
                        {b.abertas} {b.abertas === 1 ? "aberta" : "abertas"}
                        {b.risco ? ` · ${b.risco} em risco` : ""} · {b.confirmacoes} conf.
                      </span>
                    </div>
                    <div className="mt-1 h-2.5 rounded-full bg-muted">
                      <div
                        className="h-2.5 rounded-full"
                        style={{
                          width: `${(b.pontos / maxPts) * 100}%`,
                          background: "var(--risco)",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        <section className="mt-6 overflow-hidden rounded-3xl border border-border bg-card">
          <div className="h-[420px]">
            <MapaReal />
          </div>
        </section>
      </main>
    </div>
  );
}

function Kpi({ v, l, cor }: { v: number | string; l: string; cor?: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <div className="font-display text-2xl font-bold" style={cor ? { color: cor } : undefined}>
        {v}
      </div>
      <div className="text-xs text-muted-foreground">{l}</div>
    </div>
  );
}
