import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Sequence } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { loadFont as loadSora } from "@remotion/google-fonts/Sora";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const sora = loadSora("normal", { weights: ["600", "700", "800"], subsets: ["latin"] });
const inter = loadInter("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin"] });

// palette
const INK = "#0d1b26";
const SAND = "#fbf7ee";
const RIVER = "#0b6b78";
const AMBER = "#f0a83b";
const SAUDE = "#d93a3a";
const ASSIST = "#8b5cf6";
const AMBIENTE = "#4aa06b";

const displayFF = sora.fontFamily;
const bodyFF = inter.fontFamily;

export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: SAND, fontFamily: bodyFF }}>
      {/* persistent noise/grid background */}
      <PersistentBg />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={100}>
          <SceneLogo />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition timing={springTiming({ config: { damping: 200 }, durationInFrames: 18 })} presentation={fade()} />

        <TransitionSeries.Sequence durationInFrames={150}>
          <SceneProblema />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition timing={springTiming({ config: { damping: 200 }, durationInFrames: 20 })} presentation={slide({ direction: "from-right" })} />

        <TransitionSeries.Sequence durationInFrames={170}>
          <SceneCriar />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition timing={springTiming({ config: { damping: 200 }, durationInFrames: 20 })} presentation={fade()} />

        <TransitionSeries.Sequence durationInFrames={160}>
          <SceneMapa />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition timing={springTiming({ config: { damping: 200 }, durationInFrames: 20 })} presentation={slide({ direction: "from-right" })} />

        <TransitionSeries.Sequence durationInFrames={130}>
          <ScenePainel />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition timing={springTiming({ config: { damping: 200 }, durationInFrames: 18 })} presentation={fade()} />

        <TransitionSeries.Sequence durationInFrames={110}>
          <SceneFinal />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

/* Persistent subtle river gradient */
const PersistentBg: React.FC = () => {
  const frame = useCurrentFrame();
  const shift = Math.sin(frame / 60) * 20;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(1200px 800px at ${50 + shift}% -10%, rgba(11,107,120,0.10), transparent 60%), radial-gradient(1000px 700px at ${20 - shift}% 110%, rgba(240,168,59,0.10), transparent 60%), ${SAND}`,
      }}
    />
  );
};

/* ---- Scene 1: Logo ---- */
const SceneLogo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s1 = spring({ frame, fps, config: { damping: 12 } });
  const s2 = spring({ frame: frame - 12, fps, config: { damping: 14 } });
  const s3 = spring({ frame: frame - 24, fps, config: { damping: 18 } });
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 28, transform: `scale(${s1})` }}>
        <LogoMark size={140} />
        <div>
          <div style={{ fontFamily: displayFF, fontWeight: 800, fontSize: 120, color: INK, letterSpacing: -3, lineHeight: 1 }}>
            Espia<span style={{ color: AMBER }}>Só</span>
          </div>
          <div style={{ opacity: s2, transform: `translateY(${(1 - s2) * 20}px)`, fontFamily: bodyFF, fontWeight: 500, fontSize: 28, color: RIVER, marginTop: 12 }}>
            Reclamações públicas em tempo real
          </div>
        </div>
      </div>
      <div
        style={{
          marginTop: 60,
          opacity: s3,
          transform: `translateY(${(1 - s3) * 20}px)`,
          fontFamily: displayFF,
          fontWeight: 600,
          fontSize: 22,
          color: INK,
          letterSpacing: 6,
          textTransform: "uppercase",
        }}
      >
        Belém · Pará · Brasil
      </div>
    </AbsoluteFill>
  );
};

const LogoMark: React.FC<{ size: number }> = ({ size }) => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame / 8) * 0.05;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="46" fill={RIVER} />
      <circle cx="50" cy="50" r="34" fill={SAND} />
      <circle cx="50" cy="50" r={16 * pulse} fill={AMBER} />
      <path d="M50 92 L60 78 L40 78 Z" fill={RIVER} />
    </svg>
  );
};

/* ---- Scene 2: Problema (fragmentação) ---- */
const SceneProblema: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const title = spring({ frame, fps, config: { damping: 18 } });
  const items = ["OGM", "SESMA", "SEMAS", "Disque-100", "Cidade Linda", "Cidadão Online"];
  return (
    <AbsoluteFill style={{ padding: 100, justifyContent: "center" }}>
      <div style={{ opacity: title, transform: `translateY(${(1 - title) * 30}px)` }}>
        <div style={{ fontFamily: displayFF, fontWeight: 700, fontSize: 32, color: SAUDE, letterSpacing: 4, textTransform: "uppercase" }}>
          Hoje
        </div>
        <div style={{ fontFamily: displayFF, fontWeight: 800, fontSize: 90, color: INK, letterSpacing: -2, lineHeight: 1.05, marginTop: 8 }}>
          Reclamar em Belém é<br />
          <span style={{ color: SAUDE }}>reclamar no vazio.</span>
        </div>
      </div>

      <div style={{ marginTop: 60, display: "flex", flexWrap: "wrap", gap: 20 }}>
        {items.map((it, i) => {
          const s = spring({ frame: frame - 20 - i * 6, fps, config: { damping: 14 } });
          const drift = Math.sin((frame + i * 20) / 30) * 6;
          return (
            <div
              key={it}
              style={{
                opacity: s,
                transform: `translateY(${(1 - s) * 40 + drift}px) rotate(${(i - 2.5) * 2}deg)`,
                padding: "22px 34px",
                background: "white",
                border: `2px solid ${INK}10`,
                borderRadius: 20,
                fontFamily: bodyFF,
                fontWeight: 700,
                fontSize: 32,
                color: INK,
                boxShadow: "0 12px 30px rgba(13,27,38,0.10)",
              }}
            >
              {it}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---- Scene 3: Criar reclamação (mock phone) ---- */
const SceneCriar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phone = spring({ frame, fps, config: { damping: 18 } });
  const cat = spring({ frame: frame - 25, fps, config: { damping: 12 } });
  const foto = spring({ frame: frame - 55, fps, config: { damping: 14 } });
  const loc = spring({ frame: frame - 85, fps, config: { damping: 14 } });
  const publish = spring({ frame: frame - 120, fps, config: { damping: 10 } });
  return (
    <AbsoluteFill style={{ padding: 80 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 80, height: "100%" }}>
        {/* left copy */}
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: displayFF, fontWeight: 700, fontSize: 28, color: RIVER, letterSpacing: 4, textTransform: "uppercase" }}>
            Passo 01
          </div>
          <div style={{ fontFamily: displayFF, fontWeight: 800, fontSize: 84, color: INK, letterSpacing: -2, lineHeight: 1, marginTop: 12 }}>
            O cidadão<br />cria o <span style={{ color: RIVER }}>PIN</span>.
          </div>
          <div style={{ fontFamily: bodyFF, fontWeight: 500, fontSize: 32, color: "#4a5b68", marginTop: 24, maxWidth: 520, lineHeight: 1.4 }}>
            Foto, localização automática e categoria. <b style={{ color: INK }}>30 segundos.</b>
          </div>
        </div>

        {/* phone */}
        <Phone scale={phone}>
          <div style={{ padding: 20, height: "100%", display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: displayFF, fontWeight: 700, fontSize: 22, color: INK }}>Nova reclamação</div>
            <div style={{ fontSize: 12, color: "#6b7a85", marginTop: 4 }}>Vai levar 30 segundos.</div>

            <div style={{ marginTop: 18, fontSize: 11, fontWeight: 700, color: "#6b7a85", letterSpacing: 1, textTransform: "uppercase" }}>Categoria</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 6 }}>
              {[
                { l: "Saúde", c: SAUDE, e: "🏥", sel: true },
                { l: "Assist.", c: ASSIST, e: "🤝", sel: false },
                { l: "Ambiente", c: AMBIENTE, e: "🌳", sel: false },
              ].map((c) => (
                <div
                  key={c.l}
                  style={{
                    padding: 10,
                    borderRadius: 12,
                    background: c.sel ? c.c : "white",
                    border: `2px solid ${c.sel ? c.c : "#e5e7eb"}`,
                    color: c.sel ? "white" : INK,
                    textAlign: "center",
                    fontSize: 11,
                    fontWeight: 700,
                    transform: c.sel ? `scale(${cat})` : "scale(1)",
                  }}
                >
                  <div style={{ fontSize: 22 }}>{c.e}</div>
                  {c.l}
                </div>
              ))}
            </div>

            <div style={{ marginTop: 14, fontSize: 11, fontWeight: 700, color: "#6b7a85", letterSpacing: 1, textTransform: "uppercase" }}>Foto</div>
            <div
              style={{
                marginTop: 6,
                height: 90,
                borderRadius: 12,
                border: "2px dashed #d5dbe0",
                background: "#f2f5f7",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                color: "#6b7a85",
                overflow: "hidden",
                position: "relative",
              }}
            >
              <div style={{
                position: "absolute", inset: 0,
                background: `linear-gradient(135deg, ${SAUDE}22, ${AMBER}22)`,
                opacity: foto,
              }} />
              <span style={{ position: "relative", opacity: 1 - foto * 0.7 }}>📷 Tirar foto</span>
              {foto > 0.6 && <span style={{ position: "absolute", fontSize: 40 }}>✓</span>}
            </div>

            <div style={{ marginTop: 14, fontSize: 11, fontWeight: 700, color: "#6b7a85", letterSpacing: 1, textTransform: "uppercase" }}>Local</div>
            <div style={{ marginTop: 6, padding: 10, borderRadius: 12, background: "white", border: "1px solid #e5e7eb", opacity: loc, transform: `translateX(${(1 - loc) * -20}px)` }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: INK }}>📍 UPA da Sacramenta</div>
              <div style={{ fontSize: 10, color: "#6b7a85" }}>Sacramenta · Belém/PA</div>
            </div>

            <div style={{ flex: 1 }} />
            <div
              style={{
                marginTop: 12,
                padding: "14px 0",
                textAlign: "center",
                background: RIVER,
                color: "white",
                fontFamily: displayFF,
                fontWeight: 700,
                fontSize: 15,
                borderRadius: 14,
                transform: `scale(${1 + publish * 0.02})`,
                boxShadow: `0 10px 20px ${RIVER}55`,
                opacity: publish > 0 ? 1 : 0.4,
              }}
            >
              Publicar reclamação
            </div>
          </div>
        </Phone>
      </div>
    </AbsoluteFill>
  );
};

const Phone: React.FC<{ scale: number; children: React.ReactNode }> = ({ scale, children }) => {
  return (
    <div
      style={{
        width: 380,
        height: 780,
        borderRadius: 52,
        background: INK,
        padding: 12,
        boxShadow: "0 40px 80px rgba(13,27,38,0.35)",
        transform: `scale(${scale})`,
      }}
    >
      <div style={{ width: "100%", height: "100%", background: SAND, borderRadius: 42, overflow: "hidden", position: "relative" }}>
        {children}
      </div>
    </div>
  );
};

/* ---- Scene 4: Mapa se enche de pins ---- */
const SceneMapa: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = spring({ frame, fps, config: { damping: 18 } });

  // Fake pin coordinates
  const pins = [
    { x: 22, y: 40, c: SAUDE }, { x: 34, y: 25, c: SAUDE },
    { x: 48, y: 50, c: AMBIENTE }, { x: 60, y: 30, c: ASSIST },
    { x: 70, y: 55, c: SAUDE }, { x: 80, y: 40, c: AMBIENTE },
    { x: 30, y: 65, c: ASSIST }, { x: 55, y: 70, c: SAUDE },
    { x: 72, y: 72, c: AMBIENTE }, { x: 42, y: 35, c: SAUDE },
    { x: 65, y: 45, c: ASSIST }, { x: 50, y: 20, c: AMBIENTE },
    { x: 25, y: 55, c: SAUDE }, { x: 78, y: 62, c: SAUDE },
  ];

  return (
    <AbsoluteFill style={{ padding: 80 }}>
      <div style={{ opacity: t, transform: `translateY(${(1 - t) * 20}px)` }}>
        <div style={{ fontFamily: displayFF, fontWeight: 700, fontSize: 28, color: RIVER, letterSpacing: 4, textTransform: "uppercase" }}>Passo 02</div>
        <div style={{ fontFamily: displayFF, fontWeight: 800, fontSize: 78, color: INK, letterSpacing: -2, lineHeight: 1, marginTop: 12 }}>
          A comunidade <span style={{ color: AMBER }}>confirma</span>.
        </div>
        <div style={{ fontFamily: bodyFF, fontSize: 28, color: "#4a5b68", marginTop: 16 }}>
          Como o Waze com trânsito — mas para serviços públicos.
        </div>
      </div>

      {/* map surface */}
      <div style={{ marginTop: 40, flex: 1, borderRadius: 32, position: "relative", overflow: "hidden", boxShadow: "0 30px 60px rgba(13,27,38,0.15)", background: "#c8dfe0" }}>
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox="0 0 100 60" preserveAspectRatio="none">
          <defs>
            <linearGradient id="mapg" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#dfece7" />
              <stop offset="1" stopColor="#c1d8db" />
            </linearGradient>
          </defs>
          <rect width="100" height="60" fill="url(#mapg)" />
          {/* rio */}
          <path d="M-5 48 Q 25 40 45 46 T 105 44 L 105 65 L -5 65 Z" fill={RIVER} opacity="0.35" />
          {/* streets */}
          {[10, 20, 30, 40, 50].map((y) => (
            <path key={y} d={`M0 ${y} L100 ${y - 1}`} stroke="white" strokeWidth="0.35" opacity="0.7" />
          ))}
          {[15, 30, 45, 60, 75, 90].map((x) => (
            <path key={x} d={`M${x} 0 L${x + 1} 60`} stroke="white" strokeWidth="0.35" opacity="0.6" />
          ))}
        </svg>

        {pins.map((p, i) => {
          const s = spring({ frame: frame - 10 - i * 6, fps, config: { damping: 10 } });
          const pulse = Math.max(0, 1 - ((frame - 10 - i * 6) / 30));
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: `${p.x}%`,
                top: `${p.y}%`,
                transform: `translate(-50%, -100%) scale(${s})`,
              }}
            >
              {pulse > 0 && (
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "70%",
                    width: 60,
                    height: 60,
                    marginLeft: -30,
                    marginTop: -30,
                    borderRadius: "50%",
                    background: p.c,
                    opacity: pulse * 0.4,
                    transform: `scale(${1 + (1 - pulse) * 2})`,
                  }}
                />
              )}
              <svg width="44" height="56" viewBox="0 0 26 34">
                <path d="M13 0 C 5.8 0 0 5.8 0 13 C 0 22 13 34 13 34 C 13 34 26 22 26 13 C 26 5.8 20.2 0 13 0 Z" fill={p.c} />
                <circle cx="13" cy="13" r="5" fill="white" />
              </svg>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---- Scene 5: Painel gestor / índice público ---- */
const ScenePainel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = spring({ frame, fps, config: { damping: 18 } });
  const bars = [
    { b: "Guamá", v: 100, n: 47 },
    { b: "Sacramenta", v: 70, n: 33 },
    { b: "Terra Firme", v: 62, n: 29 },
    { b: "Pedreira", v: 45, n: 21 },
  ];
  return (
    <AbsoluteFill style={{ padding: 80, alignItems: "center", justifyContent: "center" }}>
      <div style={{ display: "flex", gap: 80, alignItems: "center", width: "100%" }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: displayFF, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 4, textTransform: "uppercase" }}>
            Passo 03
          </div>
          <div style={{ fontFamily: displayFF, fontWeight: 800, fontSize: 82, color: INK, letterSpacing: -2, lineHeight: 1, marginTop: 12 }}>
            O gestor<br />responde <span style={{ color: AMBER }}>em público.</span>
          </div>
          <div style={{ fontFamily: bodyFF, fontSize: 26, color: "#4a5b68", marginTop: 20, maxWidth: 520, lineHeight: 1.4 }}>
            Painel por bairro para OSS, concessionárias e secretarias. O ciclo fecha, transparente.
          </div>
        </div>

        <div style={{ width: 620, background: INK, borderRadius: 32, padding: 34, color: SAND, boxShadow: "0 40px 80px rgba(13,27,38,0.35)", transform: `scale(${t})` }}>
          <div style={{ fontFamily: bodyFF, fontSize: 14, opacity: 0.7, letterSpacing: 2, textTransform: "uppercase" }}>Painel de gestão</div>
          <div style={{ fontFamily: displayFF, fontWeight: 700, fontSize: 30, marginTop: 4 }}>Bairros críticos · 7 dias</div>

          <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 18 }}>
            {bars.map((b, i) => {
              const w = spring({ frame: frame - 15 - i * 8, fps, config: { damping: 18 } });
              return (
                <div key={b.b}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: bodyFF, fontWeight: 600, fontSize: 20, marginBottom: 8 }}>
                    <span>{b.b}</span>
                    <span style={{ color: AMBER }}>{Math.round(b.n * w)}</span>
                  </div>
                  <div style={{ height: 14, background: "rgba(255,255,255,0.08)", borderRadius: 999, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${b.v * w}%`, background: `linear-gradient(90deg, ${RIVER}, ${AMBER})`, borderRadius: 999 }} />
                  </div>
                </div>
              );
            })}
          </div>

          <Sequence from={80}>
            <AlertPill />
          </Sequence>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const AlertPill: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14 } });
  return (
    <div
      style={{
        marginTop: 24,
        padding: 18,
        borderRadius: 16,
        background: SAUDE,
        display: "flex",
        alignItems: "center",
        gap: 14,
        transform: `translateY(${(1 - s) * 20}px) scale(${s})`,
      }}
    >
      <div style={{ fontSize: 30 }}>🚨</div>
      <div>
        <div style={{ fontFamily: displayFF, fontWeight: 700, fontSize: 18 }}>Alerta recorrente</div>
        <div style={{ fontFamily: bodyFF, fontSize: 14, opacity: 0.9 }}>Falta de dipirona · UPA da Sacramenta · 47 confirmações</div>
      </div>
    </div>
  );
};

/* ---- Scene 6: Final ---- */
const SceneFinal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s1 = spring({ frame, fps, config: { damping: 14 } });
  const s2 = spring({ frame: frame - 20, fps, config: { damping: 16 } });
  const under = interpolate(frame, [30, 70], [0, 100], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", background: INK }}>
      <div style={{ transform: `scale(${s1})`, display: "flex", alignItems: "center", gap: 30 }}>
        <LogoMark size={110} />
        <div style={{ fontFamily: displayFF, fontWeight: 800, fontSize: 130, color: SAND, letterSpacing: -3, lineHeight: 1 }}>
          Espia<span style={{ color: AMBER }}>Só</span>
        </div>
      </div>
      <div
        style={{
          marginTop: 36,
          opacity: s2,
          fontFamily: displayFF,
          fontWeight: 600,
          fontSize: 36,
          color: SAND,
          textAlign: "center",
          maxWidth: 900,
          lineHeight: 1.3,
        }}
      >
        Da reclamação individual à <span style={{ color: AMBER }}>pressão coletiva.</span>
      </div>
      <div style={{ marginTop: 30, height: 4, width: 400, background: "rgba(251,247,238,0.15)", borderRadius: 999, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${under}%`, background: AMBER }} />
      </div>
      <div style={{ marginTop: 20, opacity: s2, fontFamily: bodyFF, fontWeight: 500, fontSize: 20, color: SAND, opacity: 0.6, letterSpacing: 4, textTransform: "uppercase" }}>
        Belém · Pré-COP30 · 2026
      </div>
    </AbsoluteFill>
  );
};
