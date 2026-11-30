import { CATEGORIAS, NIVEL_LABEL } from "@/lib/mock-data";
import { PRIORIDADE_LABEL, type ResultadoTriagem } from "@/lib/triagem";

export function TriagemCard({ r, compact = false }: { r: ResultadoTriagem; compact?: boolean }) {
  const p = PRIORIDADE_LABEL[r.prioridade];
  const s = compact ? "text-[10px]" : "text-xs";
  return (
    <div className={`space-y-2 rounded-2xl border border-border bg-card p-3 ${s}`}>
      <div className="flex items-center justify-between gap-2">
        <span
          className="font-bold uppercase tracking-widest text-muted-foreground"
          style={{ fontSize: compact ? 8 : 10 }}
        >
          🤖 Triagem automática
        </span>
        <span
          className="rounded-full px-2 py-0.5 font-bold text-white"
          style={{ background: p.cor, fontSize: compact ? 9 : 11 }}
        >
          {p.label}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        <span
          className="rounded-full px-2 py-0.5 font-bold text-white"
          style={{ background: CATEGORIAS[r.categoria].color }}
        >
          {CATEGORIAS[r.categoria].emoji} {CATEGORIAS[r.categoria].label}
        </span>
        <span className="text-muted-foreground">confiança {r.confianca}%</span>
        {r.nivel_agua && (
          <span className="text-foreground">
            💧 {NIVEL_LABEL[r.nivel_agua]}
            {r.passagem_bloqueada ? " · 🚫 bloqueada" : ""}
          </span>
        )}
      </div>
      <div className="rounded-xl bg-muted p-2">
        <div className="text-muted-foreground">Encaminhado para</div>
        <div className="font-bold text-foreground">{r.orgao}</div>
        <div className="text-muted-foreground">{r.motivo_orgao}</div>
      </div>
      {r.fatores.length > 0 && (
        <ul className="space-y-0.5 text-foreground">
          {r.fatores.map((f) => (
            <li key={f}>• {f}</li>
          ))}
        </ul>
      )}
      {r.duplicata && (
        <div
          className="rounded-xl p-2 font-semibold"
          style={{ background: "color-mix(in oklab, var(--accent) 25%, transparent)" }}
        >
          🔁 Parecida com “{r.duplicata.titulo}” a {r.duplicata.distancia_m} m. Somada como
          confirmação, sem pin duplicado.
        </div>
      )}
    </div>
  );
}
