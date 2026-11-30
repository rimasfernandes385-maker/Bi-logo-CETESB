import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  Clock,
  Flag,
  Heart,
  Map,
  RotateCcw,
  Shield,
  Star,
  X,
} from "lucide-react";
import { TRILHA_CONTINENTES, type TrilhaContinente } from "@/data/trilha";
import { TrilhaWorldMap } from "@/components/TrilhaWorldMap";
import { soundEngine } from "@/lib/sound";

const CONQUERED_KEY = "cetesb_trilha_continentes_v1";
const VIDAS_INICIAIS = 3;
const TEMPO_CONTRA_ATAQUE = 4;
const MANOBRAS_INICIAIS = 2;

type Manobra = "pulo" | "desvio";
type ResultadoFase = "acertou" | "errou" | null;

function lerContinentesVencidos(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CONQUERED_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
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
  const [pulosRestantes, setPulosRestantes] = useState(MANOBRAS_INICIAIS);
  const [desviosRestantes, setDesviosRestantes] = useState(MANOBRAS_INICIAIS);
  const [tempoRestante, setTempoRestante] = useState(20);
  const [ataquePendente, setAtaquePendente] = useState(false);
  const [tempoAtaque, setTempoAtaque] = useState(TEMPO_CONTRA_ATAQUE);
  const [animacaoManobra, setAnimacaoManobra] = useState<Manobra | null>(null);
  const [mensagem, setMensagem] = useState("");

  const fases = continenteAtivo?.fases ?? [];
  const fase = fases[faseAtual];
  const terminou = continenteAtivo !== null && faseAtual >= fases.length;
  const semVidas = continenteAtivo !== null && vidas <= 0;

  const iniciarContinente = (continente: TrilhaContinente) => {
    setContinenteAtivo(continente);
    setSelecionadoId(continente.id);
    setFaseAtual(0);
    setEscolha(null);
    setResultado(null);
    setAcertos(0);
    setVidas(VIDAS_INICIAIS);
    setPulosRestantes(MANOBRAS_INICIAIS);
    setDesviosRestantes(MANOBRAS_INICIAIS);
    setTempoRestante(continente.fases[0]?.tempoSegundos ?? 20);
    setAtaquePendente(false);
    setTempoAtaque(TEMPO_CONTRA_ATAQUE);
    setAnimacaoManobra(null);
    setMensagem("");
  };

  const voltarAoMapa = () => {
    setContinenteAtivo(null);
    setResultado(null);
    setEscolha(null);
    setAtaquePendente(false);
    setMensagem("");
  };

  const receberDano = useCallback(
    (motivo: string) => {
      setVidas(Math.max(0, vidas - 1));
      setResultado(null);
      setAtaquePendente(false);
      setTempoAtaque(TEMPO_CONTRA_ATAQUE);
      setEscolha(null);
      setTempoRestante(fase?.tempoSegundos ?? 20);
      setMensagem(motivo);
      soundEngine.playWrong();
    },
    [vidas, fase?.tempoSegundos],
  );

  useEffect(() => {
    if (!continenteAtivo || !fase || resultado !== null || ataquePendente || vidas <= 0) return;
    if (tempoRestante <= 0) {
      receberDano(
        "O tempo acabou! Você perdeu uma vida; a mesma pergunta voltou com o cronômetro cheio.",
      );
      return;
    }
    const timer = window.setTimeout(() => {
      setTempoRestante((restante) => Math.max(0, restante - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [continenteAtivo, fase, resultado, ataquePendente, vidas, tempoRestante, receberDano]);

  useEffect(() => {
    if (!continenteAtivo || !fase || !ataquePendente || resultado !== "errou" || vidas <= 0) return;
    if (tempoAtaque <= 0) {
      receberDano(
        `${fase.inimigo.nome} acertou o contra-ataque! Você perdeu uma vida; responda de novo.`,
      );
      return;
    }
    const timer = window.setTimeout(() => {
      setTempoAtaque((restante) => Math.max(0, restante - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [continenteAtivo, fase, ataquePendente, resultado, vidas, tempoAtaque, receberDano]);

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
              Você superou {acertos} de {fases.length} inimigos. Recupere as vidas e tente de novo
              para conquistar este continente.
            </p>
            <div className="trail-result-actions">
              <button
                type="button"
                onClick={() => iniciarContinente(continenteAtivo)}
                className="trail-restart-button"
              >
                <RotateCcw size={17} aria-hidden="true" /> Tentar continente de novo
              </button>
              <button type="button" onClick={voltarAoMapa} className="trail-map-return-button">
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
            <div className="trail-result-actions">
              <button type="button" onClick={voltarAoMapa} className="trail-map-return-button">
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
  const tempoPercentual = Math.max(0, Math.round((tempoRestante / fase.tempoSegundos) * 100));
  const tempoCritico = tempoRestante <= 5;

  const escolher = (indice: number) => {
    if (resultado !== null || ataquePendente) return;
    setEscolha(indice);
    if (indice === indiceCorretaVisual) {
      setResultado("acertou");
      setAcertos((atual) => atual + 1);
      setMensagem(
        `Você superou ${fase.inimigo.nome}! Leia a explicação e a fonte antes de seguir.`,
      );
      soundEngine.playCorrect();
    } else {
      setResultado("errou");
      setAtaquePendente(true);
      setTempoAtaque(TEMPO_CONTRA_ATAQUE);
      setMensagem(
        `${fase.inimigo.nome} contra-ataca! Pule ou desvie em até ${TEMPO_CONTRA_ATAQUE} segundos.`,
      );
      soundEngine.playWrong();
    }
  };

  const usarManobra = (manobra: Manobra) => {
    if (!ataquePendente) return;
    if (manobra === "pulo" && pulosRestantes <= 0) return;
    if (manobra === "desvio" && desviosRestantes <= 0) return;
    if (manobra === "pulo") setPulosRestantes((restante) => restante - 1);
    else setDesviosRestantes((restante) => restante - 1);
    setAnimacaoManobra(manobra);
    window.setTimeout(() => setAnimacaoManobra(null), 450);
    setAtaquePendente(false);
    setTempoAtaque(TEMPO_CONTRA_ATAQUE);
    setResultado(null);
    setEscolha(null);
    setTempoRestante((restante) => Math.max(1, restante - 3));
    setMensagem("Esquiva perfeita! Você gastou 3 segundos — tente outra resposta.");
  };

  const avancar = () => {
    if (resultado !== "acertou") return;
    const proxima = faseAtual + 1;
    setEscolha(null);
    setResultado(null);
    setAtaquePendente(false);
    setMensagem("");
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

  const heroStateClass = animacaoManobra
    ? `is-${animacaoManobra}`
    : ataquePendente
      ? "is-threatened"
      : "";
  const enemyStateClass =
    resultado === "acertou" ? "is-defeated" : ataquePendente ? "is-attacking" : "";

  return (
    <section className="trail-game mx-auto w-full max-w-5xl" aria-label="Trilha de estudo CETESB">
      <div className="trail-hud">
        <div>
          <span className="trail-hud-label">MISSÃO · {continenteAtivo.nome.toUpperCase()}</span>
          <span className="trail-hud-world">{fase.mundo}</span>
        </div>
        <div className="trail-hud-stats">
          <span className="trail-lives" aria-label={`${vidas} vidas restantes`}>
            {Array.from({ length: VIDAS_INICIAIS }, (_, index) => (
              <Heart
                key={index}
                size={17}
                fill={index < vidas ? "currentColor" : "none"}
                aria-hidden="true"
              />
            ))}
          </span>
          <span className="trail-hud-score">
            <Star size={16} fill="currentColor" aria-hidden="true" /> {acertos}/{fases.length}
          </span>
          <button type="button" onClick={voltarAoMapa} className="trail-map-back">
            <Map size={14} aria-hidden="true" /> Mapa
          </button>
        </div>
      </div>

      <div
        className="trail-campaign-progress"
        aria-label={`Progresso: fase ${faseAtual + 1} de ${fases.length}`}
      >
        {fases.map((item, index) => (
          <span
            key={item.nome}
            className={`trail-progress-segment ${index < faseAtual ? "is-cleared" : ""} ${index === faseAtual ? "is-current" : ""}`}
          />
        ))}
      </div>

      <div
        className={`trail-scene trail-arena trail-biome-${continenteAtivo.temaCss} ${ataquePendente ? "is-under-attack" : ""} ${resultado === "acertou" ? "is-cleared" : ""}`}
      >
        <div className="trail-sky-glow" aria-hidden="true" />
        <div className="trail-cloud trail-cloud-one" aria-hidden="true" />
        <div className="trail-cloud trail-cloud-two" aria-hidden="true" />
        <div className="trail-mountain trail-mountain-back" aria-hidden="true" />
        <div className="trail-mountain trail-mountain-front" aria-hidden="true" />
        <div className="trail-pixel-sun" aria-hidden="true" />

        <div className="trail-arena-topline">
          <span className="trail-level-tag">{fase.nome}</span>
          <span
            className={`trail-timer ${tempoCritico ? "is-urgent" : ""}`}
            aria-label={`${tempoRestante} segundos restantes`}
          >
            <Clock size={16} aria-hidden="true" /> 00:{String(tempoRestante).padStart(2, "0")}
          </span>
        </div>
        <div
          className="trail-timer-track"
          role="progressbar"
          aria-label="Tempo para responder"
          aria-valuemin={0}
          aria-valuemax={fase.tempoSegundos}
          aria-valuenow={tempoRestante}
        >
          <span style={{ width: `${tempoPercentual}%` }} />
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

        <div className="trail-route-grid" aria-label="Alternativas de resposta">
          {alternativasOrdenadas.map((alternativa, indice) => {
            const escolhida = escolha === indice;
            const correta = indice === indiceCorretaVisual;
            const classe =
              resultado !== null && correta
                ? "is-correct"
                : escolhida && !correta
                  ? "is-wrong"
                  : "";
            const tipoPortao = ["trail-gate-green", "trail-gate-amber", "trail-gate-blue"][indice];
            return (
              <button
                key={alternativa}
                type="button"
                disabled={resultado !== null || ataquePendente}
                onClick={() => escolher(indice)}
                className={`trail-route ${tipoPortao} ${classe}`}
              >
                <span className="trail-gate-art" aria-hidden="true">
                  <span className="trail-gate-cap" />
                  <span className="trail-gate-opening" />
                  {resultado !== null && correta && (
                    <Check className="trail-gate-status" size={19} aria-hidden="true" />
                  )}
                  {escolhida && !correta && (
                    <X className="trail-gate-status" size={19} aria-hidden="true" />
                  )}
                </span>
                <span className="trail-route-label">{alternativa}</span>
              </button>
            );
          })}
        </div>

        {ataquePendente && (
          <div className="trail-dodge-panel" role="alert">
            <div>
              <strong>{fase.inimigo.nome} ataca!</strong>
              <span>Use pulo ou desvio em {tempoAtaque}s para evitar perder uma vida.</span>
            </div>
            <div className="trail-maneuver-buttons">
              <button
                type="button"
                disabled={pulosRestantes <= 0}
                onClick={() => usarManobra("pulo")}
              >
                Pular <small>{pulosRestantes}</small>
              </button>
              <button
                type="button"
                disabled={desviosRestantes <= 0}
                onClick={() => usarManobra("desvio")}
              >
                Desviar <small>{desviosRestantes}</small>
              </button>
            </div>
          </div>
        )}
        {mensagem && !ataquePendente && (
          <div
            className={`trail-live-message ${resultado === "acertou" ? "is-win" : ""}`}
            aria-live="polite"
          >
            <strong>{mensagem}</strong>
            {resultado === "acertou" && (
              <>
                <p className="trail-answer-explanation">{fase.explicacao}</p>
                <a
                  className="trail-source-link"
                  href={fase.fonte.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Fonte: {fase.fonte.titulo}
                </a>
                <button type="button" onClick={avancar} className="trail-next-button">
                  {faseAtual === fases.length - 1 ? "Conquistar continente" : "Próxima fase"}
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        )}

        <div className="trail-ground" aria-hidden="true" />
        <div
          className={`trail-hero ${heroStateClass}`}
          aria-label="Explorador da CETESB"
          role="img"
        >
          <span className="trail-hero-backpack" />
          <span className="trail-hero-head" />
          <span className="trail-hero-body" />
          <span className="trail-hero-legs" />
        </div>
        <div
          className={`trail-enemy trail-enemy-${fase.inimigo.visual} ${enemyStateClass}`}
          role="img"
          aria-label={`Inimigo: ${fase.inimigo.nome}`}
        >
          <span className="trail-enemy-eye trail-enemy-eye-one" />
          <span className="trail-enemy-eye trail-enemy-eye-two" />
          <span className="trail-enemy-mouth" />
          <strong>{fase.inimigo.nome}</strong>
        </div>
      </div>

      <div className="trail-controls trail-combat-hud">
        <span>
          <Shield size={16} aria-hidden="true" /> MANOBRAS: PULO {pulosRestantes} · DESVIO{" "}
          {desviosRestantes}
        </span>
        <span className="trail-enemy-counter">
          INIMIGOS VENCIDOS: {acertos}/{fases.length}
        </span>
      </div>
      <p className="trail-record-note">
        Responda antes do tempo acabar. Erros abrem uma janela de contra-ataque de quatro segundos.
      </p>
    </section>
  );
}
