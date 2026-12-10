import { useEffect, useRef, useState } from "react";
import { Mic, MicOff } from "lucide-react";
import { CRITERIOS_FCC, TEMAS_DISCURSIVA } from "@/data/essays";
import { anexarTranscricao, estimarLinhasRedacao, normalizarComandosDeVoz } from "@/lib/dictation";

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  readonly [index: number]: { transcript: string };
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;
type SpeechRecognitionWindow = Window & {
  SpeechRecognition?: SpeechRecognitionConstructor;
  webkitSpeechRecognition?: SpeechRecognitionConstructor;
};

function obterReconhecedorDeVoz(): SpeechRecognitionConstructor | null {
  if (typeof window === "undefined") return null;
  const navegador = window as SpeechRecognitionWindow;
  return navegador.SpeechRecognition ?? navegador.webkitSpeechRecognition ?? null;
}

function mensagemErroDitado(codigo: string): string {
  if (codigo === "not-allowed" || codigo === "service-not-allowed") {
    return "Permita o acesso ao microfone nas configurações do navegador e tente novamente.";
  }
  if (codigo === "no-speech") return "Não detectei fala. Toque no microfone para tentar de novo.";
  if (codigo === "network")
    return "O reconhecimento de voz precisa de conexão. Verifique a internet e tente novamente.";
  return "O ditado foi interrompido. Você pode tentar novamente ou continuar digitando.";
}

export function DiscursivaTrainer() {
  const [temaId, setTemaId] = useState(TEMAS_DISCURSIVA[0]?.id ?? "");
  const [texto, setTexto] = useState("");
  const [segundos, setSegundos] = useState(0);
  const [cronometroAtivo, setCronometroAtivo] = useState(false);
  const [criteriosMarcados, setCriteriosMarcados] = useState<Record<string, boolean>>({});
  const [ditadoDisponivel, setDitadoDisponivel] = useState(false);
  const [verificouDitado, setVerificouDitado] = useState(false);
  const [ditando, setDitando] = useState(false);
  const [transcricaoParcial, setTranscricaoParcial] = useState("");
  const [erroDitado, setErroDitado] = useState("");
  const reconhecedorRef = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => {
    setDitadoDisponivel(Boolean(obterReconhecedorDeVoz()));
    setVerificouDitado(true);
    return () => reconhecedorRef.current?.abort();
  }, []);

  useEffect(() => {
    if (!cronometroAtivo) return;
    const id = window.setInterval(() => setSegundos((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [cronometroAtivo]);

  const temaAtual = TEMAS_DISCURSIVA.find((t) => t.id === temaId) ?? TEMAS_DISCURSIVA[0]!;
  const caracteres = texto.length;
  const linhasEstimadas = estimarLinhasRedacao(texto);
  const naFaixaIdeal = linhasEstimadas >= 20 && linhasEstimadas <= 30;
  const mm = String(Math.floor(segundos / 60)).padStart(2, "0");
  const ss = String(segundos % 60).padStart(2, "0");

  const iniciarDitado = () => {
    const Reconhecedor = obterReconhecedorDeVoz();
    if (!Reconhecedor) {
      setErroDitado(
        "Este navegador não oferece reconhecimento de voz. Use o ditado do teclado ou digite o texto.",
      );
      return;
    }

    const reconhecedor = new Reconhecedor();
    reconhecedor.lang = "pt-BR";
    reconhecedor.continuous = true;
    reconhecedor.interimResults = true;
    reconhecedor.maxAlternatives = 1;
    reconhecedor.onresult = (evento) => {
      let final = "";
      let parcial = "";

      for (let i = evento.resultIndex; i < evento.results.length; i += 1) {
        const resultado = evento.results[i];
        const trecho = resultado[0]?.transcript ?? "";
        if (resultado.isFinal) final += trecho;
        else parcial += trecho;
      }

      if (final.trim()) setTexto((anterior) => anexarTranscricao(anterior, final));
      setTranscricaoParcial(normalizarComandosDeVoz(parcial).trim());
    };
    reconhecedor.onerror = (evento) => {
      setErroDitado(mensagemErroDitado(evento.error));
      setDitando(false);
      setTranscricaoParcial("");
      reconhecedorRef.current = null;
    };
    reconhecedor.onend = () => {
      setDitando(false);
      setTranscricaoParcial("");
      reconhecedorRef.current = null;
    };

    try {
      reconhecedorRef.current = reconhecedor;
      setErroDitado("");
      reconhecedor.start();
      setDitando(true);
    } catch {
      reconhecedorRef.current = null;
      setDitando(false);
      setErroDitado("Não foi possível iniciar o microfone. Confira a permissão e tente novamente.");
    }
  };

  const pararDitado = () => {
    setDitando(false);
    reconhecedorRef.current?.stop();
  };

  return (
    <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="flex flex-col gap-4 lg:col-span-8">
        <div className="stage-panel rounded-2xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-gold">
                Redação • Simulado FCC (20 a 30 linhas)
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold text-foreground">
                {temaAtual.titulo}
              </h2>
            </div>
            <select
              aria-label="Selecionar tema de redação"
              value={temaAtual.id}
              onChange={(e) => setTemaId(e.target.value)}
              className="rounded-xl border border-gold/50 bg-secondary px-3 py-2 text-sm text-foreground"
            >
              {TEMAS_DISCURSIVA.map((tema, index) => (
                <option key={tema.id} value={tema.id}>
                  Tema {index + 1}: {tema.titulo}
                </option>
              ))}
            </select>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-foreground/90">{temaAtual.comando}</p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            No edital, a proposta é um tema de interesse geral e não precisa estar ligada ao
            conteúdo específico. Estes temas são exercícios de treino.
          </p>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {temaAtual.textosApoio.map((apoio) => (
              <div
                key={apoio.fonte}
                className="rounded-xl border border-border bg-secondary/50 p-3 text-xs leading-relaxed"
              >
                <div className="mb-1 font-bold text-gold">{apoio.fonte}</div>
                <p className="text-foreground/85">{apoio.trecho}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="stage-panel flex flex-col gap-3 rounded-2xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <div className="flex flex-wrap items-center gap-3">
              <span
                aria-live="polite"
                className={`font-display text-base font-bold ${naFaixaIdeal ? "text-success" : linhasEstimadas > 30 ? "text-destructive" : "text-gold"}`}
              >
                {linhasEstimadas} / 20–30 linhas estimadas
              </span>
              <span className="text-muted-foreground">{caracteres} caracteres</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-bold tabular-nums text-foreground">
                {mm}:{ss}
              </span>
              <button
                type="button"
                onClick={() => setCronometroAtivo((ativo) => !ativo)}
                className="cursor-pointer rounded-lg border border-gold/50 bg-secondary px-3 py-1 text-xs font-semibold text-foreground hover:bg-secondary/80"
              >
                {cronometroAtivo ? "Pausar" : "Cronômetro"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setCronometroAtivo(false);
                  setSegundos(0);
                }}
                className="cursor-pointer rounded-lg border border-border bg-secondary/60 px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground"
              >
                Zerar
              </button>
            </div>
          </div>

          <p id="essay-line-guidance" className="text-xs text-muted-foreground">
            A contagem é aproximada (75 caracteres por linha); no exame, conte as linhas da folha
            definitiva. O edital prevê de 20 a 30 linhas.
          </p>

          <div className="rounded-xl border border-gold/30 bg-secondary/35 p-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={ditando ? pararDitado : iniciarDitado}
                disabled={!ditadoDisponivel && verificouDitado}
                aria-pressed={ditando}
                className={`inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 py-2 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${ditando ? "border-destructive/70 bg-destructive/10 text-destructive" : "border-gold/50 bg-background text-gold hover:bg-secondary"}`}
              >
                {ditando ? (
                  <MicOff aria-hidden="true" size={17} />
                ) : (
                  <Mic aria-hidden="true" size={17} />
                )}
                {ditando ? "Parar ditado" : "Gravar e transcrever"}
              </button>
              <span className="text-xs text-muted-foreground">
                Fale em português; o texto reconhecido entra ao final do rascunho.
              </span>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Comandos: “vírgula”, “ponto e vírgula”, “dois pontos”, “ponto final”, “ponto de
              interrogação”, “ponto de exclamação”, “nova linha”, “novo parágrafo”, “abre aspas” e
              “fecha aspas”.
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              O ditado depende do suporte e da conexão do navegador. O aplicativo não guarda o
              áudio; revise a transcrição no campo antes de encerrar.
            </p>
            {verificouDitado && !ditadoDisponivel && (
              <p className="mt-2 text-xs text-gold" role="status">
                Este navegador não disponibiliza reconhecimento de voz. Você ainda pode digitar ou
                usar o ditado do teclado do celular.
              </p>
            )}
            {transcricaoParcial && (
              <p className="mt-2 text-xs text-foreground/80" aria-live="polite">
                Ouvindo: {transcricaoParcial}
              </p>
            )}
            {erroDitado && (
              <p className="mt-2 text-xs text-destructive" role="alert">
                {erroDitado}
              </p>
            )}
          </div>

          <label htmlFor="essay-response" className="text-sm font-bold text-foreground">
            Sua redação
          </label>
          <textarea
            id="essay-response"
            value={texto}
            onChange={(evento) => setTexto(evento.target.value)}
            rows={24}
            aria-describedby="essay-line-guidance"
            placeholder="Escreva aqui sua dissertação argumentativa (20 a 30 linhas)..."
            className="min-h-[30rem] w-full resize-y rounded-xl border border-gold/40 bg-background/70 p-4 text-sm leading-7 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold"
          />
        </div>
      </div>

      <aside className="stage-panel flex h-fit flex-col gap-3 rounded-2xl p-5 lg:col-span-4">
        <h3 className="font-display text-xl font-bold uppercase text-gold">
          Critérios de avaliação FCC
        </h3>
        <p className="text-xs text-muted-foreground">
          Autoavaliação baseada nos critérios e pesos do edital. As caixas são apenas um checklist;
          não atribuem nota.
        </p>
        <div className="flex flex-col gap-2.5">
          {CRITERIOS_FCC.map((criterio, index) => {
            const checked = Boolean(criteriosMarcados[criterio.nome]);
            const grupoAnterior = CRITERIOS_FCC[index - 1]?.grupo;
            return (
              <div key={criterio.nome}>
                {criterio.grupo !== grupoAnterior && (
                  <h4 className="mb-2 mt-2 text-xs font-bold uppercase tracking-wide text-gold">
                    {criterio.grupo}
                  </h4>
                )}
                <label
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors ${checked ? "border-success/60 bg-success/15" : "border-border bg-secondary/45"}`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      setCriteriosMarcados((anterior) => ({
                        ...anterior,
                        [criterio.nome]: !anterior[criterio.nome],
                      }))
                    }
                    className="mt-1 accent-gold"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-foreground">
                      <span>{criterio.nome}</span>
                      <span className="text-xs font-semibold text-gold">{criterio.pontos}</span>
                    </div>
                    <div className="mt-0.5 text-xs text-muted-foreground">{criterio.descricao}</div>
                  </div>
                </label>
              </div>
            );
          })}
        </div>
      </aside>
    </section>
  );
}
