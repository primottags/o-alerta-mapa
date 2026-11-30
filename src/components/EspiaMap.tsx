// Browser-only: importado apenas via React.lazy (ver MapaReal.tsx).
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useMemo, useState } from "react";
import {
  Circle,
  MapContainer,
  Marker,
  Polygon,
  Polyline,
  Popup,
  TileLayer,
  Tooltip,
} from "react-leaflet";
import {
  AREAS_RISCO,
  BELEM_CENTER,
  CANAIS,
  CATEGORIAS,
  NIVEL_LABEL,
  ORIGEM_LABEL,
  STATUS_LABEL,
  type Categoria,
  type Ocorrencia,
} from "@/lib/mock-data";
import { areaDeRisco } from "@/lib/geo";
import { FONTE_RISCO } from "@/data/sgb-risco";
import { useOcorrencias, votar } from "@/lib/ocorrencias-store";

function token(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "#3366cc";
}

function icone(cat: Categoria, size: number) {
  const h = Math.round(size * 1.3);
  return L.divIcon({
    className: "",
    iconSize: [size, h],
    iconAnchor: [size / 2, h],
    popupAnchor: [0, -h + 4],
    html: `<svg width="${size}" height="${h}" viewBox="0 0 26 34" style="filter:drop-shadow(0 3px 4px rgb(0 0 0 / .35))"><path d="M13 0C5.8 0 0 5.8 0 13c0 9 13 21 13 21s13-12 13-21C26 5.8 20.2 0 13 0Z" style="fill:${CATEGORIAS[cat].color}"/><circle cx="13" cy="13" r="5" fill="white"/></svg>`,
  });
}

export default function EspiaMap({ compact = false }: { compact?: boolean }) {
  const { lista, votos, fonte } = useOcorrencias();
  const [camadas, setCamadas] = useState({ risco: true, canais: true, calor: false });
  const [painel, setPainel] = useState(!compact);
  const icons = useMemo(
    () => ({
      alagamento: icone("alagamento", compact ? 22 : 28),
      lixo: icone("lixo", compact ? 22 : 28),
    }),
    [compact],
  );
  const cor = useMemo(
    () => ({ risco: token("--risco"), agua: token("--alagamento"), lixo: token("--lixo") }),
    [],
  );
  const t = compact ? "text-[9px]" : "text-xs";

  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={BELEM_CENTER}
        zoom={13}
        zoomControl={!compact}
        className="h-full w-full"
        style={{ background: "var(--muted)" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {camadas.risco &&
          AREAS_RISCO.map((a, i) => (
            <Polygon
              key={a.codigo + i}
              positions={a.poligono}
              pathOptions={{
                color: cor.risco,
                fillColor: cor.risco,
                fillOpacity: a.grau === "Muito Alto" ? 0.28 : 0.16,
                weight: 1,
              }}
            >
              <Tooltip sticky>
                <div className="max-w-[220px] whitespace-normal text-[11px] leading-tight">
                  <b>
                    Risco {a.grau.toLowerCase()} · {a.tipologia}
                  </b>
                  <br />
                  {a.nome}
                  <br />
                  <span className="opacity-70">
                    ~{a.pessoas.toLocaleString("pt-BR")} pessoas · SGB {a.codigo.replace("_", " ")}
                  </span>
                </div>
              </Tooltip>
            </Polygon>
          ))}
        {camadas.canais &&
          CANAIS.map((c, i) => (
            <Polyline
              key={c.nome + i}
              positions={c.linha}
              pathOptions={{ color: cor.agua, weight: 3, opacity: 0.75 }}
            >
              <Tooltip sticky>{c.nome}</Tooltip>
            </Polyline>
          ))}
        {camadas.calor &&
          lista.map((o) => (
            <Circle
              key={"h" + o.id}
              center={[o.lat, o.lng]}
              radius={120 + o.confirmacoes * 4}
              pathOptions={{
                stroke: false,
                fillColor: cor.lixo,
                fillOpacity: 0.12 + (o.ainda / 100) * 0.15,
              }}
            />
          ))}
        {lista.map((o) => (
          <Marker key={o.id} position={[o.lat, o.lng]} icon={icons[o.categoria]}>
            <Popup maxWidth={compact ? 200 : 280} minWidth={compact ? 180 : 240}>
              <PopupBody o={o} voto={votos[o.id]} compact={compact} />
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      <div
        className={`pointer-events-none absolute left-2 top-2 z-[500] rounded-full bg-ink/85 px-2 py-0.5 font-bold uppercase tracking-wide text-background ${compact ? "text-[8px]" : "text-[10px]"}`}
      >
        {fonte === "online" ? "● Ao vivo · com exemplos simulados" : "⚠ Dados simulados"}
      </div>

      <div className="absolute right-2 top-2 z-[500] flex flex-col items-end gap-1">
        <button
          onClick={() => setPainel((v) => !v)}
          className={`rounded-full border border-border bg-card px-2 py-1 font-bold text-foreground shadow ${t}`}
        >
          🗂️ Camadas
        </button>
        {painel && (
          <div
            className={`w-44 space-y-1.5 rounded-xl border border-border bg-card/95 p-2 shadow-lg backdrop-blur ${compact ? "w-40" : "w-56"} ${t}`}
          >
            <Toggle
              on={camadas.risco}
              set={(v) => setCamadas({ ...camadas, risco: v })}
              cor="var(--risco)"
              label="Áreas de risco de alagamento"
            />
            <p className="pl-5 text-[8px] leading-tight text-muted-foreground">
              Fonte oficial:{" "}
              <a
                href={FONTE_RISCO.url}
                target="_blank"
                rel="noreferrer"
                className="pointer-events-auto underline"
              >
                SGB/CPRM, Setorização de Risco de Belém (2021)
              </a>{" "}
              — setores de inundação e alagamento, risco alto e muito alto
            </p>
            <Toggle
              on={camadas.canais}
              set={(v) => setCamadas({ ...camadas, canais: v })}
              cor="var(--alagamento)"
              label="Canais e igarapés"
            />
            <Toggle
              on={camadas.calor}
              set={(v) => setCamadas({ ...camadas, calor: v })}
              cor="var(--lixo)"
              label="Mapa de calor das denúncias"
            />
            <div className="border-t border-border pt-1.5">
              {(Object.keys(CATEGORIAS) as Categoria[]).map((k) => (
                <div key={k} className="flex items-center gap-1.5 font-semibold text-foreground">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: CATEGORIAS[k].color }}
                  />
                  {CATEGORIAS[k].emoji} {CATEGORIAS[k].label}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Toggle({
  on,
  set,
  cor,
  label,
}: {
  on: boolean;
  set: (v: boolean) => void;
  cor: string;
  label: string;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-1.5 font-semibold text-foreground">
      <input
        type="checkbox"
        checked={on}
        onChange={(e) => set(e.target.checked)}
        className="h-3 w-3"
        style={{ accentColor: cor }}
      />
      {label}
    </label>
  );
}

function PopupBody({ o, voto, compact }: { o: Ocorrencia; voto?: string; compact: boolean }) {
  const risco = areaDeRisco(o.lat, o.lng);
  const s = compact ? "text-[10px]" : "text-xs";
  return (
    <div className={`space-y-1.5 ${s}`} style={{ fontFamily: "inherit" }}>
      <div className="flex flex-wrap items-center gap-1">
        <span
          className="rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase text-white"
          style={{ background: CATEGORIAS[o.categoria].color }}
        >
          {CATEGORIAS[o.categoria].label}
        </span>
        <span className="rounded-full bg-muted px-1.5 py-0.5 text-[9px] font-bold text-foreground">
          {STATUS_LABEL[o.status]}
        </span>
        <span className="text-[9px] text-muted-foreground">{o.tempo}</span>
      </div>
      <div
        className={`font-bold leading-tight text-foreground ${compact ? "text-[12px]" : "text-sm"}`}
      >
        {o.titulo}
      </div>
      <div className="text-muted-foreground">
        {o.endereco} · {o.bairro}
      </div>
      {!compact && <div className="text-foreground">{o.descricao}</div>}
      {o.nivel_agua && (
        <div className="text-foreground">
          💧 Água: <b>{NIVEL_LABEL[o.nivel_agua]}</b>
          {o.passagem_bloqueada ? " · 🚫 passagem bloqueada" : ""}
        </div>
      )}
      {risco && (
        <div
          className="rounded-md px-1.5 py-1 font-bold"
          style={{
            background: "color-mix(in oklab, var(--risco) 15%, transparent)",
            color: "var(--risco)",
          }}
        >
          📍 Em área de risco mapeada ({risco})
        </div>
      )}
      <div className="flex items-end justify-between">
        <div>
          <span className={`font-bold text-foreground ${compact ? "text-base" : "text-lg"}`}>
            {o.ainda}%
          </span>{" "}
          <span className="text-muted-foreground">
            dizem que ainda está · {o.confirmacoes} conf.
          </span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-1">
        <button
          disabled={!!voto}
          onClick={() => votar(o.id, "ainda")}
          className="rounded-md py-1 font-bold text-primary-foreground disabled:opacity-50"
          style={{ background: "var(--primary)" }}
        >
          ✓ Ainda está
        </button>
        <button
          disabled={!!voto}
          onClick={() => votar(o.id, "resolveu")}
          className="rounded-md border border-border bg-background py-1 font-bold text-foreground disabled:opacity-50"
        >
          ✗ Já resolveu
        </button>
      </div>
      {voto && (
        <div className="text-center text-[9px] font-semibold text-muted-foreground">
          Obrigado! Seu voto foi contado.
        </div>
      )}
      <div className="text-[9px] text-muted-foreground">
        {ORIGEM_LABEL[o.origem]} · {o.autor} · {o.orgao_responsavel}
      </div>
    </div>
  );
}
