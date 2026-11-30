import { useEffect, useRef, useState } from "react";
import { TriagemCard } from "@/components/TriagemCard";
import type { Ocorrencia } from "@/lib/mock-data";
import { adicionar, useOcorrencias, votar } from "@/lib/ocorrencias-store";
import { EXEMPLOS, triar, type ResultadoTriagem } from "@/lib/triagem";

type Msg =
  | { de: "cidadao"; texto: string; audio?: boolean }
  | { de: "bot"; texto: string; triagem?: ResultadoTriagem };

const BOAS_VINDAS: Msg = {
  de: "bot",
  texto:
    "Oi! Eu sou o Espia Só 👀. Mande por texto ou áudio o que está acontecendo e a sua localização. Eu organizo e encaminho para o órgão certo.",
};

/** Simulação do canal de WhatsApp/áudio (sem integração real na demo). */
export function WhatsAppSim() {
  const { lista } = useOcorrencias();
  const [msgs, setMsgs] = useState<Msg[]>([BOAS_VINDAS]);
  const [ex, setEx] = useState(0);
  const [texto, setTexto] = useState("");
  const [gravando, setGravando] = useState(false);
  const fim = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = fim.current?.parentElement;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [msgs, gravando]);

  function enviar(conteudo: string, audio: boolean, e = EXEMPLOS[ex]!) {
    const r = triar(conteudo, e.pos, lista);
    const protocolo = `ES-${String(Date.now()).slice(-6)}`;
    if (r.duplicata) {
      votar(r.duplicata.id, "ainda");
    } else {
      const agora = new Date().toISOString();
      const nova: Ocorrencia = {
        id: `wa-${Date.now()}`,
        categoria: r.categoria,
        titulo: r.titulo_sugerido,
        descricao: conteudo,
        bairro: e.bairro,
        endereco: "Localização enviada pelo WhatsApp",
        lat: e.pos[0],
        lng: e.pos[1],
        confirmacoes: 1,
        ainda: 100,
        tempo: "agora",
        autor: "Via WhatsApp",
        status: "encaminhada",
        orgao_responsavel: r.orgao,
        origem: audio ? "audio" : "whatsapp",
        criada_em: agora,
        historico: [
          { status: "recebida", data: agora },
          { status: "encaminhada", data: agora },
        ],
        ...(r.nivel_agua
          ? { nivel_agua: r.nivel_agua, passagem_bloqueada: r.passagem_bloqueada }
          : {}),
      };
      adicionar(nova);
    }
    setMsgs((m) => [
      ...m,
      { de: "cidadao", texto: conteudo, audio },
      {
        de: "bot",
        texto: r.duplicata
          ? `Obrigado! Já tinha uma denúncia igual a ${r.duplicata.distancia_m} m daí. Somei a sua como confirmação. Protocolo ${protocolo}.`
          : `Recebido ✅ Protocolo ${protocolo}. Sua denúncia já está no mapa (${e.bairro}). Te aviso aqui quando o órgão responder.`,
        triagem: r,
      },
    ]);
    setTexto("");
    setEx((i) => (i + 1) % EXEMPLOS.length);
  }

  function gravarAudio() {
    setGravando(true);
    const e = EXEMPLOS.find((x) => x.origem === "audio") ?? EXEMPLOS[ex]!;
    setTimeout(() => {
      setGravando(false);
      enviar(e.texto, true, e);
    }, 1400);
  }

  const sugestao = EXEMPLOS[ex]!;

  return (
    <div
      className="flex h-[560px] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-border shadow-lg"
      style={{ background: "#efeae2" }}
    >
      <div
        className="flex items-center gap-3 px-4 py-3 text-white"
        style={{ background: "#075e54" }}
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-lg">
          👀
        </div>
        <div>
          <div className="text-sm font-bold">Espia Só</div>
          <div className="text-[11px] text-white/75">WhatsApp · simulação</div>
        </div>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto p-3">
        {msgs.map((m, i) =>
          m.de === "cidadao" ? (
            <div
              key={i}
              className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm px-3 py-2 text-[13px] text-[#111] shadow-sm"
              style={{ background: "#d9fdd3" }}
            >
              {m.audio && (
                <div className="mb-1 text-[11px] font-semibold text-[#075e54]">
                  🎙️ Áudio 0:14 · transcrição automática
                </div>
              )}
              {m.texto}
            </div>
          ) : (
            <div key={i} className="max-w-[90%] space-y-2">
              <div className="rounded-2xl rounded-tl-sm bg-white px-3 py-2 text-[13px] text-[#111] shadow-sm">
                {m.texto}
              </div>
              {m.triagem && <TriagemCard r={m.triagem} compact />}
            </div>
          ),
        )}
        {gravando && (
          <div
            className="ml-auto w-fit rounded-2xl px-3 py-2 text-[12px] font-semibold text-[#075e54] shadow-sm"
            style={{ background: "#d9fdd3" }}
          >
            🎙️ gravando áudio…
          </div>
        )}
        <div ref={fim} />
      </div>

      <div className="space-y-2 border-t border-black/5 bg-[#f0f2f5] p-2">
        <button
          onClick={() => setTexto(sugestao.texto)}
          className="w-full truncate rounded-full bg-white px-3 py-1.5 text-left text-[11px] text-[#54656f]"
          title={sugestao.texto}
        >
          💡 Exemplo ({sugestao.bairro}): {sugestao.texto}
        </button>
        <div className="flex items-center gap-2">
          <input
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && texto.trim() && enviar(texto.trim(), false)}
            placeholder="Escreva a denúncia…"
            className="flex-1 rounded-full bg-white px-4 py-2 text-[13px] text-[#111] outline-none"
          />
          {texto.trim() ? (
            <button
              onClick={() => enviar(texto.trim(), false)}
              className="flex h-9 w-9 items-center justify-center rounded-full text-white"
              style={{ background: "#00a884" }}
              aria-label="Enviar"
            >
              ➤
            </button>
          ) : (
            <button
              onClick={gravarAudio}
              disabled={gravando}
              className="flex h-9 w-9 items-center justify-center rounded-full text-white disabled:opacity-60"
              style={{ background: "#00a884" }}
              aria-label="Gravar áudio"
            >
              🎙️
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
