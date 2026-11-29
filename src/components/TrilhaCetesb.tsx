import { useState } from "react";
import { ArrowRight, Check, Flag, RotateCcw, Star, X } from "lucide-react";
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

  const reiniciar = () => {
    setFaseAtual(0);
    setEscolha(null);
    setAcertos(0);
  };

  if (terminou) {
    return (
      <section className="trail-game mx-auto max-w-5xl" aria-live="polite">
        <div className="trail-hud">
          <span className="trail-hud-label">MUNDO CETESB · FIM DE FASE</span>
          <span className="trail-hud-score">
            <Star size={17} fill="currentColor" aria-hidden="true" /> {acertos}/
            {TRILHA_FASES.length}
          </span>
        </div>
        <div className="trail-scene trail-finish-scene">
          <div className="trail-cloud trail-cloud-one" aria-hidden="true" />
          <div className="trail-cloud trail-cloud-two" aria-hidden="true" />
          <div className="trail-hill trail-hill-back" aria-hidden="true" />
          <div className="trail-hill trail-hill-front" aria-hidden="true" />
          <div className="trail-finish-banner">
            <Flag size={25} aria-hidden="true" />
            <p className="trail-kicker">TRILHA CONCLUÍDA</p>
            <h2>Boa jornada, biólogo!</h2>
            <p>
              Você acertou{" "}
              <strong>
                {acertos} de {TRILHA_FASES.length}
              </strong>{" "}
              desafios.
              {acertos < TRILHA_FASES.length
                ? " Revise as pistas das fases em que errou e tente novamente."
                : " Caminho perfeito — sua melhor marca foi atualizada."}
            </p>
            <p className="trail-best">
              Recorde salvo neste navegador: {melhorPontuacao}/{TRILHA_FASES.length}
            </p>
            <button type="button" onClick={reiniciar} className="trail-restart-button">
              <RotateCcw size={17} aria-hidden="true" /> Jogar outra vez
            </button>
          </div>
          <div className="trail-ground trail-finish-ground" aria-hidden="true" />
        </div>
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

  const escolher = (indice: number) => {
    if (escolha !== null) return;
    setEscolha(indice);
    if (indice === indiceCorretaVisual) {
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

  return (
    <section className="trail-game mx-auto w-full max-w-5xl" aria-label="Trilha de estudo CETESB">
      <div className="trail-hud">
        <div>
          <span className="trail-hud-label">SUPER BIÓLOGO WORLD</span>
          <span className="trail-hud-world">{fase.mundo}</span>
        </div>
        <div className="trail-hud-stats">
          <span>
            FASE {faseAtual + 1}/{TRILHA_FASES.length}
          </span>
          <span className="trail-hud-score">
            <Star size={17} fill="currentColor" aria-hidden="true" /> {acertos}
          </span>
        </div>
      </div>

      <div
        className="trail-progress-track"
        role="progressbar"
        aria-label="Progresso da trilha"
        aria-valuemin={0}
        aria-valuemax={TRILHA_FASES.length}
        aria-valuenow={faseAtual}
      >
        {TRILHA_FASES.map((item, index) => (
          <span
            key={item.nome}
            className={`trail-progress-segment ${index < faseAtual ? "is-cleared" : ""} ${index === faseAtual ? "is-current" : ""}`}
          />
        ))}
      </div>

      <div className="trail-scene">
        <div className="trail-sky-glow" aria-hidden="true" />
        <div className="trail-cloud trail-cloud-one" aria-hidden="true" />
        <div className="trail-cloud trail-cloud-two" aria-hidden="true" />
        <div className="trail-mountain trail-mountain-back" aria-hidden="true" />
        <div className="trail-mountain trail-mountain-front" aria-hidden="true" />
        <div className="trail-tree trail-tree-one" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="trail-tree trail-tree-two" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="trail-tree trail-tree-three" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="trail-pixel-sun" aria-hidden="true" />

        <div className="trail-scene-topline">
          <span className="trail-level-tag">{fase.nome}</span>
          <span className="trail-map-marker">
            <Flag size={14} aria-hidden="true" /> ROTA {faseAtual + 1}
          </span>
        </div>

        <div className="trail-clue-sign">
          <span className="trail-sign-pin" aria-hidden="true">
            ✦
          </span>
          <span className="trail-sign-label">PLACA DA TRILHA</span>
          <p>{fase.pista}</p>
        </div>

        <div className="trail-route-grid" aria-label="Escolha uma rota">
          {alternativasOrdenadas.map((alternativa, indice) => {
            const escolhida = escolha === indice;
            const correta = indice === indiceCorretaVisual;
            const mostrarCorreta = escolha !== null && correta;
            const mostrarErrada = escolhida && !correta;
            const estado = mostrarCorreta ? "is-correct" : mostrarErrada ? "is-wrong" : "";
            const tipoPortao = ["trail-gate-green", "trail-gate-amber", "trail-gate-blue"][indice];
            return (
              <button
                key={alternativa}
                type="button"
                disabled={escolha !== null}
                onClick={() => escolher(indice)}
                className={`trail-route ${tipoPortao} ${estado}`}
              >
                <span className="trail-gate-art" aria-hidden="true">
                  <span className="trail-gate-cap" />
                  <span className="trail-gate-opening" />
                  {mostrarCorreta && (
                    <Check className="trail-gate-status" size={19} aria-hidden="true" />
                  )}
                  {mostrarErrada && (
                    <X className="trail-gate-status" size={19} aria-hidden="true" />
                  )}
                </span>
                <span className="trail-route-label">{alternativa}</span>
              </button>
            );
          })}
        </div>

        {escolha !== null && (
          <div
            className={`trail-feedback ${acertou ? "is-success" : "is-retry"}`}
            aria-live="polite"
          >
            <p className="trail-feedback-title">
              {acertou ? "Caminho certo! +1 ponto" : "Essa rota não leva ao destino."}
            </p>
            <p>{fase.explicacao}</p>
            <a href={fase.fonte.url} target="_blank" rel="noreferrer">
              Fonte para revisar: {fase.fonte.titulo}
            </a>
          </div>
        )}

        <div className="trail-ground" aria-hidden="true" />
        <div className="trail-hero" aria-hidden="true">
          <span className="trail-hero-backpack" />
          <span className="trail-hero-head" />
          <span className="trail-hero-body" />
          <span className="trail-hero-legs" />
        </div>
        <div className="trail-signpost" aria-hidden="true">
          <span>+</span>
        </div>
      </div>

      <div className="trail-controls">
        <span>ESCOLHA A PASSAGEM QUE COMBINA COM A PISTA</span>
        <button
          type="button"
          disabled={escolha === null}
          onClick={avancar}
          className="trail-continue-button"
        >
          {escolha !== null && !acertou
            ? "Tentar de novo"
            : faseAtual === TRILHA_FASES.length - 1
              ? "Concluir fase"
              : "Avançar"}
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
      <p className="trail-record-note">
        Recorde pessoal salvo neste navegador: {melhorPontuacao}/{TRILHA_FASES.length}
      </p>
    </section>
  );
}
