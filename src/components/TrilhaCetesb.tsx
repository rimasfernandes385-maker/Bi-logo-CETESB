import { useState } from "react";
import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import { TRILHA_FASES } from "@/data/trilha";

const BEST_SCORE_KEY = "cetesb_trilha_best_score_v1";

function lerMelhorPontuacao(): number {
  if (typeof window === "undefined") return 0;
  try {
    return Number(window.localStorage.getItem(BEST_SCORE_KEY) ?? 0) || 0;
  } catch {
    return 0;
  }
}

export function TrilhaCetesb() {
  const [faseAtual, setFaseAtual] = useState(0);
  const [posicaoInicialAlternativas] = useState(() => Math.floor(Math.random() * 3));
  const [escolha, setEscolha] = useState<number | null>(null);
  const [acertos, setAcertos] = useState(0);
  const [melhorPontuacao, setMelhorPontuacao] = useState(lerMelhorPontuacao);

  const fase = TRILHA_FASES[faseAtual];
  const terminou = faseAtual >= TRILHA_FASES.length;

  const escolher = (indice: number) => {
    if (escolha !== null || !fase) return;
    setEscolha(indice);
    if (indice === fase.indiceCorreta) {
      const novaPontuacao = acertos + 1;
      setAcertos(novaPontuacao);
      if (typeof window !== "undefined") {
        try {
          window.localStorage.setItem(
            BEST_SCORE_KEY,
            String(Math.max(melhorPontuacao, novaPontuacao)),
          );
        } catch {
          // O jogo continua se o navegador bloquear o armazenamento local.
        }
      }
      setMelhorPontuacao((anterior) => Math.max(anterior, novaPontuacao));
    }
  };

  const avancar = () => {
    if (escolha === null) return;
    if (escolha !== indiceCorretaVisual) {
      setEscolha(null);
      return;
    }
    setEscolha(null);
    setFaseAtual((atual) => atual + 1);
  };

  const reiniciar = () => {
    setFaseAtual(0);
    setEscolha(null);
    setAcertos(0);
  };

  if (terminou) {
    return (
      <section
        className="stage-panel mx-auto max-w-3xl rounded-2xl p-6 text-center sm:p-8"
        aria-live="polite"
      >
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Trilha concluída</p>
        <h2 className="mt-2 font-display text-3xl font-bold uppercase text-foreground">
          Boa jornada, biólogo!
        </h2>
        <p className="mt-3 text-muted-foreground">
          Você acertou{" "}
          <strong className="text-gold">
            {acertos} de {TRILHA_FASES.length}
          </strong>{" "}
          desafios.
          {acertos < TRILHA_FASES.length
            ? " Revise as pistas das fases em que errou e tente novamente."
            : " Caminho perfeito — sua melhor marca foi atualizada."}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Melhor marca: {melhorPontuacao}/{TRILHA_FASES.length}
        </p>
        <button
          type="button"
          onClick={reiniciar}
          className="gold-bar mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-3 font-display font-bold uppercase"
        >
          <RotateCcw size={17} aria-hidden="true" /> Jogar outra vez
        </button>
      </section>
    );
  }

  if (!fase) return null;

  const deslocamento = (posicaoInicialAlternativas + faseAtual) % fase.alternativas.length;
  const alternativasOrdenadas = [
    ...fase.alternativas.slice(deslocamento),
    ...fase.alternativas.slice(0, deslocamento),
  ];
  const indiceCorretaVisual =
    (fase.indiceCorreta - deslocamento + fase.alternativas.length) % fase.alternativas.length;
  const acertou = escolha === indiceCorretaVisual;
  const progresso = Math.round((faseAtual / TRILHA_FASES.length) * 100);

  return (
    <section className="mx-auto w-full max-w-4xl" aria-label="Trilha de estudo CETESB">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
            Super Biólogo World
          </p>
          <h2 className="font-display text-2xl font-bold uppercase text-foreground sm:text-3xl">
            {fase.mundo}
          </h2>
        </div>
        <p className="text-sm font-semibold text-muted-foreground">
          Fase {faseAtual + 1}/{TRILHA_FASES.length} · {acertos} acertos
        </p>
      </div>

      <div
        className="mb-5 h-2 overflow-hidden rounded-full bg-secondary"
        role="progressbar"
        aria-label="Progresso da trilha"
        aria-valuemin={0}
        aria-valuemax={TRILHA_FASES.length}
        aria-valuenow={faseAtual}
      >
        <div
          className="h-full rounded-full bg-gold transition-all duration-500"
          style={{ width: `${progresso}%` }}
        />
      </div>

      <article className="stage-panel overflow-hidden rounded-2xl">
        <div className="border-b border-gold/25 bg-secondary/40 px-5 py-4 sm:px-7">
          <p className="text-xs font-bold uppercase tracking-widest text-gold">{fase.nome}</p>
          <p className="mt-2 font-display text-xl font-semibold leading-snug text-foreground sm:text-2xl">
            {fase.pista}
          </p>
        </div>

        <div className="p-5 sm:p-7">
          <p className="mb-4 text-sm text-muted-foreground">
            Escolha o caminho que corresponde à pista:
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            {alternativasOrdenadas.map((alternativa, indice) => {
              const escolhida = escolha === indice;
              const correta = indice === indiceCorretaVisual;
              const mostrarCorreta = escolha !== null && correta;
              const mostrarErrada = escolhida && !correta;
              const estilo = mostrarCorreta
                ? "border-success bg-success/15 text-foreground"
                : mostrarErrada
                  ? "border-destructive bg-destructive/15 text-foreground"
                  : "border-gold/35 bg-background/60 text-foreground hover:border-gold hover:bg-secondary/70";
              return (
                <button
                  key={alternativa}
                  type="button"
                  disabled={escolha !== null}
                  onClick={() => escolher(indice)}
                  className={`min-h-20 rounded-xl border-2 p-4 text-left font-semibold transition-colors disabled:cursor-default ${estilo}`}
                >
                  <span className="flex items-start justify-between gap-2">
                    <span>{alternativa}</span>
                    {mostrarCorreta && (
                      <Check
                        className="shrink-0 text-success"
                        size={18}
                        aria-label="Caminho correto"
                      />
                    )}
                    {mostrarErrada && (
                      <X
                        className="shrink-0 text-destructive"
                        size={18}
                        aria-label="Caminho incorreto"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {escolha !== null && (
            <div
              className={`mt-5 rounded-xl border p-4 ${acertou ? "border-success/50 bg-success/10" : "border-gold/40 bg-secondary/60"}`}
              aria-live="polite"
            >
              <p className="font-bold text-foreground">
                {acertou ? "Caminho certo! +1 ponto" : "Essa rota não leva ao destino."}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">{fase.explicacao}</p>
              <a
                className="mt-2 inline-block text-xs font-semibold text-gold underline underline-offset-4"
                href={fase.fonte.url}
                target="_blank"
                rel="noreferrer"
              >
                Fonte para revisar: {fase.fonte.titulo}
              </a>
            </div>
          )}

          <div className="mt-5 flex items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              Pista curta · escolha rápida · explicação após a decisão
            </p>
            <button
              type="button"
              disabled={escolha === null}
              onClick={avancar}
              className="gold-bar inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 font-display font-bold uppercase disabled:opacity-40"
            >
              {escolha !== null && !acertou
                ? "Tentar de novo"
                : faseAtual === TRILHA_FASES.length - 1
                  ? "Concluir"
                  : "Avançar"}
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>

      <p className="mt-3 text-center text-xs text-muted-foreground">
        Recorde pessoal salvo neste navegador: {melhorPontuacao}/{TRILHA_FASES.length}
      </p>
    </section>
  );
}
