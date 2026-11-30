import { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  Clock,
  Flag,
  Heart,
  Map,
  RotateCcw,
  Star,
  Wind,
  X,
} from "lucide-react";
import { TRILHA_CONTINENTES, type TrilhaContinente } from "@/data/trilha";
import { TrilhaWorldMap } from "@/components/TrilhaWorldMap";
import { soundEngine } from "@/lib/sound";

const CONQUERED_KEY = "cetesb_trilha_continentes_v1";
const VIDAS_INICIAIS = 3;

function lerContinentesVencidos(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CONQUERED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
}

function salvarContinentesVencidos(lista: string[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONQUERED_KEY, JSON.stringify(lista));
  } catch {
    // O jogo continua se o navegador bloquear o armazenamento local.
  }
}

type ResultadoFase = "acertou" | "errou" | "tempo" | "desviou" | null;

export function TrilhaCetesb() {
  const [selecionadoId, setSelecionadoId] = useState(TRILHA_CONTINENTES[0]!.id);
  const [continenteAtivo, setContinenteAtivo] = useState<TrilhaContinente | null>(null);
  const [vencidos, setVencidos] = useState<string[]>(lerContinentesVencidos);

  const [faseAtual, setFaseAtual] = useState(0);
  const [posicaoInicialAlternativas] = useState(() => Math.floor(Math.random() * 3));
  const [escolha, setEscolha] = useState<number | null>(null);
  const [resultado, setResultado] = useState<ResultadoFase>(null);
  const [acertos, setAcertos] = useState(0);
  const [vidas, setVidas] = useState(VIDAS_INICIAIS);
  const [desviosRestantes, setDesviosRestantes] = useState(1);
  const [tempoRestante, setTempoRestante] = useState(20);

  const fases = continenteAtivo?.fases ?? [];
  const fase = fases[faseAtual];
  const terminou = continenteAtivo !== null && faseAtual >= fases.length;
  const semVidas = continenteAtivo !== null && vidas <= 0;

  const iniciarContinente = (continente: TrilhaContinente) => {
    setContinenteAtivo(continente);
    setFaseAtual(0);
    setEscolha(null);
    setResultado(null);
    setAcertos(0);
    setVidas(VIDAS_INICIAIS);
    setDesviosRestantes(1);
    setTempoRestante(continente.fases[0]?.tempoSegundos ?? 20);
  };

  const voltarAoMapa = () => {
    setContinenteAtivo(null);
    setResultado(null);
    setEscolha(null);
  };

  useEffect(() => {
    if (!continenteAtivo || !fase || resultado !== null || vidas <= 0) return;
    const timer = window.setInterval(() => {
      setTempoRestante((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setResultado("tempo");
          setVidas((v) => Math.max(0, v - 1));
          soundEngine.playWrong();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [continenteAtivo, fase, resultado, vidas]);

  if (!continenteAtivo) {
    return (
      <TrilhaWorldMap
        selecionadoId={selecionadoId}
        vencidos={vencidos}
        onSelecionar={setSelecionadoId}
        onIniciar={iniciarContinente}
      />
    );
  }

  if (semVidas) {
    return (
      <section className="trail-game mx-auto max-w-5xl" aria-live="polite">
        <div className="trail-hud">
          <span className="trail-hud-label">GAME OVER · {continenteAtivo.nome.toUpperCase()}</span>
          <button type="button" onClick={voltarAoMapa} className="trail-map-back">
            <Map size={15} aria-hidden="true" /> Mapa-múndi
          </button>
        </div>
        <div className="trail-scene trail-finish-scene">
          <div className="trail-finish-banner">
            <p className="trail-kicker">OS INIMIGOS VENCERAM DESTA VEZ</p>
            <h2>Tente novamente em {continenteAtivo.nome}!</h2>
            <p>
              Você superou {acertos} de {fases.length} inimigos. Respire fundo e tente de novo para
              conquistar este continente.
            </p>
            <div className="trail-finish-actions">
              <button
                type="button"
                onClick={() => iniciarContinente(continenteAtivo)}
                className="trail-restart-button"
              >
                <RotateCcw size={17} aria-hidden="true" /> Tentar continente de novo
              </button>
              <button type="button" onClick={voltarAoMapa} className="trail-continue-button">
                <Map size={17} aria-hidden="true" /> Voltar ao mapa-múndi
              </button>
            </div>
          </div>
          <div className="trail-ground trail-finish-ground" aria-hidden="true" />
        </div>
      </section>
    );
  }

  if (terminou) {
    return (
      <section className="trail-game mx-auto max-w-5xl" aria-live="polite">
        <div className="trail-hud">
          <span className="trail-hud-label">
            {continenteAtivo.nome.toUpperCase()} · CONQUISTADO!
          </span>
          <span className="trail-hud-score">
            <Star size={17} fill="currentColor" aria-hidden="true" /> {acertos}/{fases.length}
          </span>
        </div>
        <div className="trail-scene trail-finish-scene">
          <div className="trail-finish-banner">
            <Flag size={25} aria-hidden="true" />
            <p className="trail-kicker">CONTINENTE VENCIDO</p>
            <h2>{continenteAtivo.nome} conquistado!</h2>
            <p>
              Você superou todos os inimigos em <strong>{continenteAtivo.pais}</strong> com{" "}
              <strong>
                {vidas} {vidas === 1 ? "vida restante" : "vidas restantes"}
              </strong>
              . Escolha o próximo destino no mapa-múndi!
            </p>
            <div className="trail-finish-actions">
              <button type="button" onClick={voltarAoMapa} className="trail-continue-button">
                <Map size={17} aria-hidden="true" /> Voltar ao mapa-múndi
              </button>
              <button
                type="button"
                onClick={() => iniciarContinente(continenteAtivo)}
                className="trail-restart-button"
              >
                <RotateCcw size={17} aria-hidden="true" /> Jogar de novo
              </button>
            </div>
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
  const passou = resultado === "acertou" || resultado === "desviou";
  const tempoPercentual = Math.max(0, Math.round((tempoRestante / fase.tempoSegundos) * 100));
  const tempoCritico = tempoRestante <= 5;

  const escolher = (indice: number) => {
    if (resultado !== null) return;
    setEscolha(indice);
    if (indice === indiceCorretaVisual) {
      setResultado("acertou");
      setAcertos((a) => a + 1);
      soundEngine.playCorrect();
    } else {
      setResultado("errou");
      setVidas((v) => Math.max(0, v - 1));
      soundEngine.playWrong();
    }
  };

  const usarDesvio = () => {
    if (resultado !== null || desviosRestantes <= 0) return;
    setDesviosRestantes((d) => d - 1);
    setResultado("desviou");
    soundEngine.playCorrect();
  };

  const avancar = () => {
    if (resultado === null) return;
    if (!passou) {
      setEscolha(null);
      setResultado(null);
      setTempoRestante(fase.tempoSegundos);
      return;
    }
    const proxima = faseAtual + 1;
    setEscolha(null);
    setResultado(null);
    setFaseAtual(proxima);
    if (proxima >= fases.length) {
      soundEngine.playVictory();
      if (!vencidos.includes(continenteAtivo.id)) {
        const atualizados = [...vencidos, continenteAtivo.id];
        setVencidos(atualizados);
        salvarContinentesVencidos(atualizados);
      }
    } else {
      setTempoRestante(fases[proxima]?.tempoSegundos ?? 20);
    }
  };

  const heroStateClass =
    resultado === "acertou"
      ? "is-jumping"
      : resultado === "desviou"
        ? "is-dodging"
        : resultado === "errou" || resultado === "tempo"
          ? "is-hit"
          : "";

  const enemyStateClass =
    resultado === "acertou" || resultado === "desviou"
      ? "is-defeated"
      : resultado === "errou" || resultado === "tempo"
        ? "is-attacking"
        : "";

  return (
    <section className="trail-game mx-auto w-full max-w-5xl" aria-label="Trilha de estudo CETESB">
      <div className="trail-hud">
        <div>
          <span className="trail-hud-label">{continenteAtivo.nome.toUpperCase()}</span>
          <span className="trail-hud-world">{fase.mundo}</span>
        </div>
        <div className="trail-hud-stats">
          <span className="trail-hearts" aria-label={`${vidas} vidas restantes`}>
            {Array.from({ length: VIDAS_INICIAIS }).map((_, idx) => (
              <Heart
                key={idx}
                size={16}
                fill={idx < vidas ? "currentColor" : "none"}
                className={idx < vidas ? "is-full" : "is-empty"}
                aria-hidden="true"
              />
            ))}
          </span>
          <span className={`trail-timer-pill ${tempoCritico ? "is-critical" : ""}`}>
            <Clock size={15} aria-hidden="true" /> {tempoRestante}s
          </span>
          <button type="button" onClick={voltarAoMapa} className="trail-map-back">
            <Map size={14} aria-hidden="true" /> Mapa
          </button>
        </div>
      </div>

      <div
        className="trail-timer-bar-track"
        role="timer"
        aria-label={`Tempo restante: ${tempoRestante} segundos`}
      >
        <div
          className={`trail-timer-bar-fill ${tempoCritico ? "is-critical" : ""}`}
          style={{ width: `${tempoPercentual}%` }}
        />
      </div>

      <div className={`trail-scene trail-biome-${continenteAtivo.temaCss}`}>
        <div className="trail-sky-glow" aria-hidden="true" />
        <div className="trail-cloud trail-cloud-one" aria-hidden="true" />
        <div className="trail-cloud trail-cloud-two" aria-hidden="true" />
        <div className="trail-mountain trail-mountain-back" aria-hidden="true" />
        <div className="trail-mountain trail-mountain-front" aria-hidden="true" />
        <div className="trail-pixel-sun" aria-hidden="true" />

        <div className="trail-scene-topline">
          <span className="trail-level-tag">{fase.nome}</span>
          <span className="trail-map-marker">
            <Flag size={14} aria-hidden="true" /> FASE {faseAtual + 1}/{fases.length}
          </span>
        </div>

        <div className="trail-clue-sign">
          <span className="trail-sign-pin" aria-hidden="true">
            ✦
          </span>
          <span className="trail-sign-label">
            INIMIGO À FRENTE: {fase.inimigo.nome.toUpperCase()} — {fase.inimigo.fala}
          </span>
          <p>{fase.pista}</p>
        </div>

        <div className="trail-route-grid" aria-label="Escolha uma rota">
          {alternativasOrdenadas.map((alternativa, indice) => {
            const escolhida = escolha === indice;
            const correta = indice === indiceCorretaVisual;
            const mostrarCorreta = resultado !== null && correta;
            const mostrarErrada = escolhida && !correta;
            const estado = mostrarCorreta ? "is-correct" : mostrarErrada ? "is-wrong" : "";
            const tipoPortao = ["trail-gate-green", "trail-gate-amber", "trail-gate-blue"][indice];
            return (
              <button
                key={alternativa}
                type="button"
                disabled={resultado !== null}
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

        {resultado !== null && (
          <div
            className={`trail-feedback ${passou ? "is-success" : "is-retry"}`}
            aria-live="polite"
          >
            <p className="trail-feedback-title">
              {resultado === "acertou" && `Você superou ${fase.inimigo.nome}!`}
              {resultado === "desviou" && `Esquiva perfeita! Você desviou de ${fase.inimigo.nome}.`}
              {resultado === "errou" && `${fase.inimigo.nome} bloqueou a passagem! (-1 vida)`}
              {resultado === "tempo" && `Tempo esgotado! ${fase.inimigo.nome} atacou! (-1 vida)`}
            </p>
            <p>{fase.explicacao}</p>
            <a href={fase.fonte.url} target="_blank" rel="noreferrer">
              Fonte para revisar: {fase.fonte.titulo}
            </a>
          </div>
        )}

        <div className="trail-ground" aria-hidden="true" />
        <div className={`trail-hero ${heroStateClass}`} aria-hidden="true">
          <span className="trail-hero-backpack" />
          <span className="trail-hero-head" />
          <span className="trail-hero-body" />
          <span className="trail-hero-legs" />
        </div>

        <div
          className={`trail-enemy trail-enemy-${fase.inimigo.visual} ${enemyStateClass}`}
          aria-hidden="true"
        >
          <span className="trail-enemy-eye" />
          <span className="trail-enemy-badge">{fase.inimigo.nome}</span>
        </div>
      </div>

      <div className="trail-controls">
        <button
          type="button"
          disabled={resultado !== null || desviosRestantes <= 0}
          onClick={usarDesvio}
          className="trail-dodge-button"
        >
          <Wind size={16} aria-hidden="true" /> Desviar ({desviosRestantes}x)
        </button>
        <button
          type="button"
          disabled={resultado === null}
          onClick={avancar}
          className="trail-continue-button"
        >
          {resultado !== null && !passou
            ? "Tentar de novo"
            : faseAtual === fases.length - 1
              ? "Conquistar continente"
              : "Avançar"}
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
