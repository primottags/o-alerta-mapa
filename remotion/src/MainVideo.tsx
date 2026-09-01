import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Img,
  staticFile,
} from "remotion";
import { loadFont as loadSora } from "@remotion/google-fonts/Sora";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const sora = loadSora("normal", { weights: ["600", "700", "800"], subsets: ["latin"] });
const inter = loadInter("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

// palette (matches app)
const INK = "#0d1b26";
const SAND = "#fbf7ee";
const RIVER = "#0b6b78";
const AMBER = "#f0a83b";
const SAUDE = "#d93a3a";
const ASSIST = "#8b5cf6";
const AMBIENTE = "#4aa06b";

const displayFF = sora.fontFamily;
const bodyFF = inter.fontFamily;

// ============== TIMELINE ==============
// 30fps, 870 frames = 29s. Loopável.
const T = {
  splash: [0, 90] as const,
  mapa: [90, 270] as const,
  criar: [270, 450] as const,
  feed: [450, 660] as const,
  banco: [660, 810] as const,
  outro: [810, 870] as const,
};

// Phone dimensions inside the 1920x1080 canvas
const PHONE_W = 420;
const PHONE_H = 880;
const PHONE_LEFT = 1920 / 2 - PHONE_W / 2 + 340;
const PHONE_TOP = 1080 / 2 - PHONE_H / 2;

type Tab = "mapa" | "criar" | "feed";

const tabForFrame = (f: number): Tab => {
  if (f < T.criar[0]) return "mapa";
  if (f < T.feed[0]) return "criar";
  return "feed";
};

export const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const inBanco = frame >= T.banco[0] && frame < T.outro[0];
  const inOutro = frame >= T.outro[0];
  return (
    <AbsoluteFill style={{ background: SAND, fontFamily: bodyFF, overflow: "hidden" }}>
      <PersistentBg />

      {/* Phone walkthrough — hidden during banco/outro */}
      {!inBanco && !inOutro && (
        <>
          <SideCopy />
          <div
            style={{
              position: "absolute",
              left: PHONE_LEFT,
              top: PHONE_TOP,
              width: PHONE_W,
              height: PHONE_H,
            }}
          >
            <PhoneShell>
              <ScreenSwitcher />
              <BottomNav />
            </PhoneShell>
          </div>
          <Cursor />
        </>
      )}

      {/* Splash overlay */}
      {frame < T.splash[1] + 8 && <SplashOverlay />}

      {/* Banco de dados scene */}
      {inBanco && <BancoScene />}

      {/* Outro overlay */}
      {frame >= T.outro[0] - 6 && <OutroOverlay />}

      {/* Top-left brand mark (persistent after splash, hidden in outro) */}
      {frame >= T.splash[1] && frame < T.outro[0] && <BrandCorner />}

      <LoopChip />
    </AbsoluteFill>
  );
};

/* ---------------- background ---------------- */
const PersistentBg: React.FC = () => {
  const frame = useCurrentFrame();
  const shift = Math.sin(frame / 60) * 20;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(1400px 900px at ${50 + shift}% -10%, rgba(11,107,120,0.12), transparent 60%), radial-gradient(1100px 800px at ${20 - shift}% 110%, rgba(240,168,59,0.12), transparent 60%), ${SAND}`,
      }}
    />
  );
};

const BrandCorner: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        top: 48,
        left: 60,
        display: "flex",
        alignItems: "center",
        gap: 14,
      }}
    >
      <Img src={staticFile("images/logo.png")} style={{ height: 64, width: "auto" }} />
      <div style={{ fontFamily: displayFF, fontWeight: 800, fontSize: 34, color: INK, letterSpacing: -1 }}>
        Espia<span style={{ color: AMBER }}>Só</span>
      </div>
    </div>
  );
};

const LoopChip: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const opacity = interpolate(
    frame,
    [0, 30, durationInFrames - 30, durationInFrames],
    [0, 0.5, 0.5, 0],
    { extrapolateRight: "clamp" },
  );
  return (
    <div
      style={{
        position: "absolute",
        bottom: 40,
        left: 60,
        opacity,
        fontFamily: bodyFF,
        fontWeight: 600,
        fontSize: 14,
        color: INK,
        letterSpacing: 3,
        textTransform: "uppercase",
      }}
    >
      Demo · loop
    </div>
  );
};

/* ---------------- splash ---------------- */
const SplashOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14 } });
  const exit = interpolate(frame, [T.splash[1] - 20, T.splash[1] + 8], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tag = spring({ frame: frame - 18, fps, config: { damping: 16 } });
  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        background: SAND,
        opacity: exit,
      }}
    >
      <Img
        src={staticFile("images/logo.png")}
        style={{
          height: 400,
          width: "auto",
          transform: `scale(${enter})`,
        }}
      />
      <div
        style={{
          marginTop: 32,
          opacity: tag,
          transform: `translateY(${(1 - tag) * 20}px)`,
          fontFamily: displayFF,
          fontWeight: 700,
          fontSize: 40,
          color: INK,
          letterSpacing: -1,
        }}
      >
        Transformando <span style={{ color: AMBER }}>reclamação</span> em <span style={{ color: RIVER }}>informação</span>.
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- outro ---------------- */
const OutroOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - T.outro[0];
  const fadeIn = interpolate(local, [-6, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        background: SAND,
        opacity: fadeIn,
      }}
    >
      <Img src={staticFile("images/logo.png")} style={{ height: 320, width: "auto" }} />
      <div
        style={{
          marginTop: 28,
          fontFamily: displayFF,
          fontWeight: 800,
          fontSize: 56,
          color: INK,
          letterSpacing: -1.5,
          textAlign: "center",
          maxWidth: 1300,
          lineHeight: 1.15,
        }}
      >
        Transformando <span style={{ color: AMBER }}>reclamação</span> em <span style={{ color: RIVER }}>informação</span>.
      </div>
      <div
        style={{
          marginTop: 22,
          fontFamily: bodyFF,
          fontWeight: 600,
          fontSize: 20,
          color: RIVER,
          letterSpacing: 4,
          textTransform: "uppercase",
        }}
      >
        Belém · Pará
      </div>
      <div
        style={{
          marginTop: 28,
          fontFamily: bodyFF,
          fontWeight: 500,
          fontSize: 16,
          color: "#64748b",
          letterSpacing: 0.5,
          textAlign: "center",
          padding: "10px 22px",
          borderRadius: 999,
          background: "rgba(255,255,255,0.7)",
          border: "1px solid rgba(13,27,38,0.08)",
        }}
      >
        Dados demonstrativos · não reais
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- side copy ---------------- */
const SideCopy: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < T.splash[1] || frame >= T.banco[0]) return null;

  const scenes = [
    {
      range: T.mapa,
      kicker: "Passo 01 · Ver",
      title: "O mapa da cidade,",
      titleAccent: "em tempo real.",
      body: "PINs coloridos por categoria mostram onde o serviço público falhou agora.",
    },
    {
      range: T.criar,
      kicker: "Passo 02 · Criar",
      title: "Reclamar leva",
      titleAccent: "30 segundos.",
      body: "Foto, localização automática e categoria. O cidadão vira sensor da cidade.",
    },
    {
      range: T.feed,
      kicker: "Passo 03 · Validar",
      title: "A comunidade",
      titleAccent: "confirma junto.",
      body: "Cada vizinho confirma se o problema ainda está acontecendo, mantendo o mapa atualizado.",
    },
  ];

  const active = scenes.find((s) => frame >= s.range[0] && frame < s.range[1]);
  if (!active) return null;

  const local = frame - active.range[0];
  const dur = active.range[1] - active.range[0];
  const enter = interpolate(local, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exit = interpolate(local, [dur - 15, dur], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(enter, exit);

  return (
    <div
      style={{
        position: "absolute",
        left: 100,
        top: 220,
        width: 720,
        opacity,
        transform: `translateY(${(1 - enter) * 20}px)`,
      }}
    >
      <div
        style={{
          fontFamily: displayFF,
          fontWeight: 700,
          fontSize: 22,
          color: RIVER,
          letterSpacing: 5,
          textTransform: "uppercase",
        }}
      >
        {active.kicker}
      </div>
      <div
        style={{
          marginTop: 18,
          fontFamily: displayFF,
          fontWeight: 800,
          fontSize: 88,
          color: INK,
          letterSpacing: -2,
          lineHeight: 1.02,
        }}
      >
        {active.title}
        <br />
        <span style={{ color: AMBER }}>{active.titleAccent}</span>
      </div>
      <div
        style={{
          marginTop: 30,
          fontFamily: bodyFF,
          fontWeight: 500,
          fontSize: 28,
          color: "#465864",
          lineHeight: 1.4,
          maxWidth: 640,
        }}
      >
        {active.body}
      </div>
    </div>
  );
};

/* ---------------- phone shell ---------------- */
const PhoneShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: frame - (T.splash[1] - 20),
    fps,
    config: { damping: 18 },
  });
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        borderRadius: 60,
        background: INK,
        padding: 14,
        boxShadow: "0 50px 90px rgba(13,27,38,0.35)",
        transform: `scale(${enter})`,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          background: SAND,
          borderRadius: 48,
          overflow: "hidden",
          position: "relative",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: 140,
            height: 26,
            background: INK,
            borderBottomLeftRadius: 16,
            borderBottomRightRadius: 16,
            zIndex: 30,
          }}
        />
        <div
          style={{
            padding: "18px 26px 6px",
            display: "flex",
            justifyContent: "space-between",
            fontSize: 13,
            fontWeight: 700,
            color: INK,
          }}
        >
          <span>9:41</span>
          <span>●●●● 100%</span>
        </div>
        {children}
      </div>
    </div>
  );
};

/* ---------------- screen switcher ---------------- */
const ScreenSwitcher: React.FC = () => {
  const frame = useCurrentFrame();
  const tab = tabForFrame(frame);
  return (
    <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
      {tab === "mapa" && <MapaScreen />}
      {tab === "criar" && <CriarScreen />}
      {tab === "feed" && <FeedScreen />}
    </div>
  );
};

/* ---------------- bottom nav ---------------- */
const BottomNav: React.FC = () => {
  const frame = useCurrentFrame();
  const active = tabForFrame(frame);
  const items: { key: Tab; icon: string; label: string; big?: boolean }[] = [
    { key: "mapa", icon: "🗺", label: "Mapa" },
    { key: "criar", icon: "＋", label: "Criar", big: true },
    { key: "feed", icon: "💬", label: "Feed" },
  ];
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        borderTop: "1px solid #e5e7eb",
        background: "white",
        padding: "8px 0 14px",
      }}
    >
      {items.map((it) => {
        const isActive = active === it.key;
        return (
          <div
            key={it.key}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              fontSize: 12,
              fontWeight: 700,
              color: isActive ? RIVER : "#94a3b8",
            }}
          >
            <div
              style={{
                fontSize: it.big ? 22 : 20,
                width: it.big ? 40 : "auto",
                height: it.big ? 40 : "auto",
                borderRadius: it.big ? 999 : 0,
                background: it.big ? RIVER : "transparent",
                color: it.big ? "white" : undefined,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {it.icon}
            </div>
            {it.label}
          </div>
        );
      })}
    </div>
  );
};

/* ---------------- cursor ---------------- */
type CursorMove = { at: number; xPct: number; yPct: number; tap?: boolean };

// tab x positions with 3 tabs: 16%, 50%, 84%
const CURSOR_PATH: CursorMove[] = [
  { at: T.mapa[0] + 10, xPct: 85, yPct: 90 },
  { at: T.mapa[0] + 40, xPct: 55, yPct: 55, tap: true }, // tap pin
  { at: T.mapa[0] + 110, xPct: 30, yPct: 80 },
  // Move to Criar tab
  { at: T.criar[0] - 20, xPct: 50, yPct: 96, tap: true },
  { at: T.criar[0] + 30, xPct: 50, yPct: 96 },
  // Tap Saúde
  { at: T.criar[0] + 60, xPct: 22, yPct: 30, tap: true },
  // Tap Foto
  { at: T.criar[0] + 95, xPct: 50, yPct: 46, tap: true },
  // Tap Publicar
  { at: T.criar[0] + 140, xPct: 50, yPct: 88, tap: true },
  // Move to Feed tab
  { at: T.feed[0] - 15, xPct: 84, yPct: 96, tap: true },
  { at: T.feed[0] + 30, xPct: 84, yPct: 96 },
  // Tap "Ainda está" on first card
  { at: T.feed[0] + 80, xPct: 82, yPct: 30, tap: true },
  // Tap "Ainda está" on second card
  { at: T.feed[0] + 130, xPct: 82, yPct: 48, tap: true },
  // Tap on third
  { at: T.feed[0] + 180, xPct: 82, yPct: 65, tap: true },
  { at: T.banco[0] - 15, xPct: 95, yPct: 105 },
];

const Cursor: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < T.mapa[0] - 10 || frame >= T.banco[0] - 10) return null;

  let a = CURSOR_PATH[0];
  let b = CURSOR_PATH[CURSOR_PATH.length - 1];
  for (let i = 0; i < CURSOR_PATH.length - 1; i++) {
    if (frame >= CURSOR_PATH[i].at && frame <= CURSOR_PATH[i + 1].at) {
      a = CURSOR_PATH[i];
      b = CURSOR_PATH[i + 1];
      break;
    }
  }
  const t = interpolate(frame, [a.at, b.at], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const et = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const xPct = a.xPct + (b.xPct - a.xPct) * et;
  const yPct = a.yPct + (b.yPct - a.yPct) * et;

  const x = PHONE_LEFT + (xPct / 100) * PHONE_W;
  const y = PHONE_TOP + (yPct / 100) * PHONE_H;

  const nearestTap = CURSOR_PATH.find(
    (w) => w.tap && Math.abs(w.at - frame) < 12,
  );
  const tapT = nearestTap ? 1 - Math.abs(nearestTap.at - frame) / 12 : 0;

  return (
    <>
      {nearestTap && (
        <div
          style={{
            position: "absolute",
            left: PHONE_LEFT + (nearestTap.xPct / 100) * PHONE_W - 40,
            top: PHONE_TOP + (nearestTap.yPct / 100) * PHONE_H - 40,
            width: 80,
            height: 80,
            borderRadius: "50%",
            border: `4px solid ${AMBER}`,
            opacity: tapT * 0.7,
            transform: `scale(${1 + (1 - tapT) * 1.4})`,
            pointerEvents: "none",
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          width: 44,
          height: 44,
          borderRadius: "50%",
          background: `radial-gradient(circle at 30% 30%, white 0%, ${AMBER} 80%)`,
          boxShadow: "0 6px 18px rgba(0,0,0,0.35)",
          transform: "translate(-50%, -50%)",
          border: "3px solid white",
          pointerEvents: "none",
          zIndex: 40,
        }}
      />
    </>
  );
};

/* ============================================================
   SCREENS
   ============================================================ */

/* ---- MAPA ---- */
const PINS = [
  { x: 22, y: 40, c: SAUDE, sel: false },
  { x: 34, y: 25, c: SAUDE, sel: false },
  { x: 48, y: 50, c: AMBIENTE, sel: false },
  { x: 60, y: 30, c: ASSIST, sel: false },
  { x: 55, y: 55, c: SAUDE, sel: true },
  { x: 80, y: 40, c: AMBIENTE, sel: false },
  { x: 30, y: 65, c: ASSIST, sel: false },
  { x: 72, y: 60, c: AMBIENTE, sel: false },
  { x: 42, y: 35, c: SAUDE, sel: false },
  { x: 65, y: 45, c: ASSIST, sel: false },
  { x: 25, y: 55, c: SAUDE, sel: false },
];

const MapaScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - T.mapa[0];
  const cardShow = spring({
    frame: frame - (T.mapa[0] + 45),
    fps,
    config: { damping: 16 },
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ padding: "10px 14px", display: "flex", gap: 8 }}>
        <div
          style={{
            flex: 1,
            background: "white",
            border: "1px solid #e5e7eb",
            borderRadius: 999,
            padding: "8px 14px",
            fontSize: 13,
            color: "#94a3b8",
            fontWeight: 500,
          }}
        >
          🔍 Buscar em Belém
        </div>
        <div
          style={{
            width: 36,
            height: 36,
            background: "white",
            border: "1px solid #e5e7eb",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          ⚙
        </div>
      </div>

      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        <svg
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="mapg2" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#dfece7" />
              <stop offset="1" stopColor="#bfd6da" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#mapg2)" />
          <path
            d="M-5 80 Q 25 65 45 75 T 105 72 L 105 110 L -5 110 Z"
            fill={RIVER}
            opacity="0.35"
          />
          {[15, 30, 50, 65].map((y) => (
            <path key={y} d={`M0 ${y} L100 ${y - 1}`} stroke="white" strokeWidth="0.4" opacity="0.7" />
          ))}
          {[20, 45, 70, 90].map((x) => (
            <path key={x} d={`M${x} 0 L${x + 1} 100`} stroke="white" strokeWidth="0.35" opacity="0.6" />
          ))}
        </svg>

        <div
          style={{
            position: "absolute",
            left: 12,
            top: 12,
            background: "rgba(255,255,255,0.9)",
            padding: "8px 10px",
            borderRadius: 12,
            fontSize: 11,
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {[
            { c: SAUDE, l: "Saúde" },
            { c: ASSIST, l: "Assistência" },
            { c: AMBIENTE, l: "Ambiente" },
          ].map((r) => (
            <div key={r.l} style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 700 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: r.c }} />
              {r.l}
            </div>
          ))}
        </div>

        {PINS.map((p, i) => {
          const s = spring({ frame: local - 5 - i * 3, fps, config: { damping: 12 } });
          const pulse = p.sel && frame >= T.mapa[0] + 40
            ? Math.max(0, 1 - ((frame - (T.mapa[0] + 40)) / 30))
            : 0;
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
                    top: "80%",
                    marginLeft: -30,
                    marginTop: -30,
                    width: 60,
                    height: 60,
                    borderRadius: "50%",
                    background: p.c,
                    opacity: pulse * 0.5,
                    transform: `scale(${1 + (1 - pulse) * 2})`,
                  }}
                />
              )}
              <svg width={p.sel ? 40 : 28} height={p.sel ? 52 : 36} viewBox="0 0 26 34">
                <path d="M13 0 C 5.8 0 0 5.8 0 13 C 0 22 13 34 13 34 C 13 34 26 22 26 13 C 26 5.8 20.2 0 13 0 Z" fill={p.c} />
                <circle cx="13" cy="13" r="5" fill="white" />
              </svg>
            </div>
          );
        })}
      </div>

      {cardShow > 0.01 && (
        <div
          style={{
            margin: "0 12px 12px",
            background: "white",
            borderRadius: 20,
            padding: 14,
            boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
            transform: `translateY(${(1 - cardShow) * 40}px)`,
            opacity: cardShow,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <div style={{ background: SAUDE, color: "white", fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 999, textTransform: "uppercase", letterSpacing: 0.5 }}>
                  Saúde
                </div>
                <div style={{ fontSize: 11, color: "#94a3b8" }}>há 34 min</div>
              </div>
              <div style={{ marginTop: 6, fontSize: 15, fontWeight: 700, color: INK, lineHeight: 1.2 }}>
                Fila de 6h para consulta
              </div>
              <div style={{ fontSize: 12, color: "#64748b" }}>UPA do Guamá</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: INK }}>94%</div>
              <div style={{ fontSize: 9, fontWeight: 700, color: "#94a3b8", lineHeight: 1.1 }}>
                dizem que<br />ainda está
              </div>
            </div>
          </div>
          <div style={{ marginTop: 10, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <div style={{ background: RIVER, color: "white", textAlign: "center", padding: "10px 0", borderRadius: 12, fontSize: 12, fontWeight: 700 }}>
              ✓ Ainda está
            </div>
            <div style={{ background: "white", border: "1px solid #e5e7eb", color: INK, textAlign: "center", padding: "10px 0", borderRadius: 12, fontSize: 12, fontWeight: 700 }}>
              ✗ Já resolveu
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ---- CRIAR ---- */
const CriarScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - T.criar[0];
  const catSel = spring({ frame: local - 55, fps, config: { damping: 12 } });
  const foto = spring({ frame: local - 90, fps, config: { damping: 14 } });
  const pub = spring({ frame: local - 130, fps, config: { damping: 12 } });

  return (
    <div style={{ padding: "14px 18px", display: "flex", flexDirection: "column", gap: 12, height: "100%" }}>
      <div>
        <div style={{ fontSize: 20, fontWeight: 800, color: INK }}>Nova reclamação</div>
        <div style={{ fontSize: 12, color: "#64748b" }}>Vai levar 30 segundos.</div>
      </div>

      <div style={{ fontSize: 11, fontWeight: 700, color: "#64748b", letterSpacing: 1, textTransform: "uppercase" }}>Categoria</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
        {[
          { l: "Saúde", c: SAUDE, e: "🏥", sel: true },
          { l: "Assist.", c: ASSIST, e: "🤝", sel: false },
          { l: "Ambiente", c: AMBIENTE, e: "🌳", sel: false },
        ].map((c) => (
          <div
            key={c.l}
            style={{
              padding: 12,
              borderRadius: 14,
              background: c.sel ? c.c : "white",
              border: `2px solid ${c.sel ? c.c : "#e5e7eb"}`,
              color: c.sel ? "white" : INK,
              textAlign: "center",
              fontSize: 12,
              fontWeight: 700,
              transform: c.sel ? `scale(${1 + catSel * 0.05})` : "scale(1)",
            }}
          >
            <div style={{ fontSize: 24 }}>{c.e}</div>
            {c.l}
          </div>
        ))}
      </div>

      <div style={{ fontSize: 11, fontWeight: 700, color: "#64748b", letterSpacing: 1, textTransform: "uppercase" }}>Foto</div>
      <div
        style={{
          height: 100,
          borderRadius: 14,
          border: "2px dashed #d5dbe0",
          background: `linear-gradient(135deg, ${SAUDE}${foto > 0.3 ? "40" : "00"}, ${AMBER}${foto > 0.3 ? "40" : "00"}), #f2f5f7`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 13,
          color: "#64748b",
          fontWeight: 600,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {foto < 0.5 ? "📷 Tirar foto do local" : <span style={{ fontSize: 36 }}>✓ Foto pronta</span>}
      </div>

      <div style={{ fontSize: 11, fontWeight: 700, color: "#64748b", letterSpacing: 1, textTransform: "uppercase" }}>Local</div>
      <div style={{ padding: 12, borderRadius: 14, background: "white", border: "1px solid #e5e7eb", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ fontSize: 20 }}>📍</div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: INK }}>UPA da Sacramenta</div>
          <div style={{ fontSize: 11, color: "#94a3b8" }}>Sacramenta · Belém/PA</div>
        </div>
      </div>

      <div style={{ fontSize: 11, fontWeight: 700, color: "#64748b", letterSpacing: 1, textTransform: "uppercase" }}>Descrição</div>
      <div style={{ padding: 10, borderRadius: 14, background: "white", border: "1px solid #e5e7eb", fontSize: 12, color: INK, lineHeight: 1.4 }}>
        Cheguei com minha mãe com febre. Farmácia sem dipirona há 3 dias.
      </div>

      <div style={{ flex: 1 }} />
      <div
        style={{
          padding: "14px 0",
          textAlign: "center",
          background: RIVER,
          color: "white",
          fontWeight: 800,
          fontSize: 15,
          borderRadius: 16,
          boxShadow: `0 10px 20px ${RIVER}55`,
          transform: `scale(${1 + pub * 0.03})`,
        }}
      >
        {pub > 0.7 ? "✓ Publicada!" : "Publicar reclamação"}
      </div>
    </div>
  );
};

/* ---- FEED ---- */
const FEED_ITEMS = [
  { cat: SAUDE, emoji: "🏥", title: "Fila de 6h para consulta", place: "UPA do Guamá · há 34 min", desc: "Só 1 clínico geral atendendo.", conf: 132, still: 94 },
  { cat: SAUDE, emoji: "🏥", title: "Falta de dipirona injetável", place: "UPA Sacramenta · há 12 min", desc: "Farmácia sem dipirona há 3 dias.", conf: 47, still: 89 },
  { cat: ASSIST, emoji: "🤝", title: "CRAS fechado sem aviso", place: "Terra Firme · há 1 h", desc: "Portão fechado, sem cartaz.", conf: 23, still: 71 },
  { cat: AMBIENTE, emoji: "🌳", title: "Igarapé com óleo", place: "Tucunduba · há 2 h", desc: "Mancha de óleo. Peixes mortos.", conf: 88, still: 82 },
];

const FeedScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - T.feed[0];
  // Sequential taps on items 0, 1, 2 at frames 80, 130, 180
  const tapFrames = [80, 130, 180];
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", overflow: "hidden" }}>
      <div style={{ padding: "10px 18px 4px" }}>
        <div style={{ fontSize: 20, fontWeight: 800, color: INK }}>Perto de você</div>
        <div style={{ fontSize: 12, color: "#64748b" }}>Confirme se o problema ainda está acontecendo</div>
      </div>
      <div style={{ padding: "8px 12px", display: "flex", flexDirection: "column", gap: 10, overflow: "hidden" }}>
        {FEED_ITEMS.map((it, i) => {
          const s = spring({ frame: local - 8 - i * 8, fps, config: { damping: 16 } });
          const tapAt = tapFrames[i];
          const tapped = tapAt !== undefined && local > tapAt;
          const confDelta = tapped
            ? interpolate(local, [tapAt, tapAt + 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
            : 0;
          return (
            <div
              key={i}
              style={{
                background: "white",
                border: "1px solid #e5e7eb",
                borderRadius: 18,
                padding: 12,
                opacity: s,
                transform: `translateY(${(1 - s) * 20}px)`,
                boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: it.cat + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
                  {it.emoji}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 800, color: INK, lineHeight: 1.15 }}>{it.title}</div>
                  <div style={{ fontSize: 10, color: "#94a3b8" }}>{it.place}</div>
                </div>
              </div>
              <div style={{ marginTop: 6, fontSize: 11, color: INK, lineHeight: 1.35 }}>{it.desc}</div>
              <div style={{ marginTop: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: 10, color: "#94a3b8", fontWeight: 600 }}>
                  👥 {it.conf + Math.round(confDelta)} confirmações · <span style={{ color: SAUDE, fontWeight: 800 }}>{it.still}% ainda</span>
                </div>
                <div
                  style={{
                    background: tapped ? AMBIENTE : RIVER,
                    color: "white",
                    padding: "6px 12px",
                    borderRadius: 999,
                    fontSize: 10,
                    fontWeight: 800,
                    transform: tapped ? `scale(${1 + confDelta * 0.08})` : "scale(1)",
                  }}
                >
                  {tapped ? "✓ Confirmado" : "Ainda está"}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ============================================================
   BANCO DE DADOS SCENE
   ============================================================ */
const BancoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - T.banco[0];

  const kicker = spring({ frame: local, fps, config: { damping: 18 } });
  const title = spring({ frame: local - 8, fps, config: { damping: 16 } });
  const body = spring({ frame: local - 18, fps, config: { damping: 18 } });

  // Counters
  const c1 = interpolate(local, [30, 90], [0, 12483], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const c2 = interpolate(local, [40, 100], [0, 47210], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const c3 = interpolate(local, [50, 110], [0, 89], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const c4 = interpolate(local, [60, 120], [0, 342], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const grid = spring({ frame: local - 40, fps, config: { damping: 20 } });

  // exit fade
  const exit = interpolate(local, [T.banco[1] - T.banco[0] - 20, T.banco[1] - T.banco[0]], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ padding: "80px 100px", opacity: exit, background: SAND }}>
      <PersistentBg />
      <BrandCorner />

      <div style={{ position: "relative", marginTop: 120 }}>
        <div
          style={{
            opacity: kicker,
            transform: `translateY(${(1 - kicker) * 20}px)`,
            fontFamily: displayFF,
            fontWeight: 700,
            fontSize: 22,
            color: AMBER,
            letterSpacing: 5,
            textTransform: "uppercase",
          }}
        >
          Passo 04 · Inteligência
        </div>
        <div
          style={{
            marginTop: 16,
            opacity: title,
            transform: `translateY(${(1 - title) * 30}px)`,
            fontFamily: displayFF,
            fontWeight: 800,
            fontSize: 92,
            color: INK,
            letterSpacing: -2,
            lineHeight: 1.02,
            maxWidth: 1400,
          }}
        >
          Cada reclamação validada vira <span style={{ color: RIVER }}>dado.</span>
          <br />
          Milhares delas viram <span style={{ color: AMBER }}>banco de dados.</span>
        </div>
        <div
          style={{
            marginTop: 24,
            opacity: body,
            fontFamily: bodyFF,
            fontWeight: 500,
            fontSize: 26,
            color: "#465864",
            maxWidth: 1200,
            lineHeight: 1.4,
          }}
        >
          Georreferenciado, categorizado e confirmado pela comunidade — pronto para pesquisa,
          jornalismo de dados, políticas públicas e parcerias.
        </div>

        <div
          style={{
            marginTop: 60,
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 24,
            opacity: grid,
            transform: `translateY(${(1 - grid) * 30}px)`,
          }}
        >
          <MetricCard label="Reclamações registradas" value={Math.round(c1).toLocaleString("pt-BR")} tint={RIVER} />
          <MetricCard label="Confirmações da comunidade" value={Math.round(c2).toLocaleString("pt-BR")} tint={AMBER} />
          <MetricCard label="Bairros mapeados" value={Math.round(c3).toString()} tint={AMBIENTE} suffix=" / 96" />
          <MetricCard label="Serviços monitorados" value={Math.round(c4).toString()} tint={SAUDE} />
        </div>

        {/* growing chart */}
        <div
          style={{
            marginTop: 40,
            opacity: grid,
            background: INK,
            borderRadius: 24,
            padding: 28,
            display: "flex",
            gap: 30,
            alignItems: "center",
            boxShadow: "0 30px 60px rgba(13,27,38,0.25)",
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: bodyFF, fontSize: 14, color: "rgba(251,247,238,0.6)", letterSpacing: 2, textTransform: "uppercase", fontWeight: 700 }}>
              Volume de dados
            </div>
            <div style={{ marginTop: 6, fontFamily: displayFF, fontWeight: 800, fontSize: 34, color: SAND, letterSpacing: -1 }}>
              Crescimento por semana
            </div>
            <div style={{ marginTop: 12, fontFamily: bodyFF, fontSize: 18, color: "rgba(251,247,238,0.75)", lineHeight: 1.4, maxWidth: 480 }}>
              Cada barra é um raio-x semanal de onde o serviço público está falhando em Belém.
            </div>
          </div>
          <ChartBars />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const MetricCard: React.FC<{ label: string; value: string; tint: string; suffix?: string }> = ({ label, value, tint, suffix }) => (
  <div
    style={{
      background: "white",
      borderRadius: 24,
      padding: 26,
      boxShadow: "0 20px 40px rgba(13,27,38,0.10)",
      borderTop: `4px solid ${tint}`,
    }}
  >
    <div
      style={{
        fontFamily: bodyFF,
        fontSize: 14,
        fontWeight: 700,
        color: "#64748b",
        textTransform: "uppercase",
        letterSpacing: 1,
      }}
    >
      {label}
    </div>
    <div
      style={{
        marginTop: 12,
        fontFamily: displayFF,
        fontWeight: 800,
        fontSize: 56,
        color: tint,
        letterSpacing: -2,
        lineHeight: 1,
      }}
    >
      {value}
      {suffix && <span style={{ fontSize: 24, color: "#94a3b8", fontWeight: 700 }}>{suffix}</span>}
    </div>
  </div>
);

const ChartBars: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - T.banco[0];
  const bars = [30, 42, 38, 55, 62, 58, 78, 88, 94, 82, 100];
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 200 }}>
      {bars.map((h, i) => {
        const s = spring({ frame: local - 55 - i * 3, fps, config: { damping: 20 } });
        return (
          <div
            key={i}
            style={{
              width: 24,
              height: `${h * s}%`,
              background: `linear-gradient(180deg, ${AMBER}, ${RIVER})`,
              borderRadius: 6,
            }}
          />
        );
      })}
    </div>
  );
};
