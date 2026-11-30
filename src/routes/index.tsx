import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DiscursivaTrainer } from "@/components/DiscursivaTrainer";
import {
  CartasModal,
  ConfirmAnswerDialog,
  PlacasPanel,
  UniversitariosPanel,
} from "@/components/LifelineModals";
import { PrizeLadder } from "@/components/PrizeLadder";
import { TrilhaCetesb } from "@/components/TrilhaCetesb";
import { QUESTIONS } from "@/data/questions";
import {
  ESCALA_PREMIOS,
  LETRAS,
  carregarEstatisticas,
  embaralharAlternativas,
  escolherProximaQuestao,
  filtrarPorModo,
  formatarReais,
  gerarCartas,
  gerarPlacas,
  gerarUniversitarios,
  registrarResposta,
  type CartaOpcao,
  type ModoEstudo,
  type PalpiteUniversitario,
  type QuestaoEmbaralhada,
  type StudyStorage,
} from "@/lib/game-engine";
import { soundEngine } from "@/lib/sound";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Show do Milhão – Edição CETESB Biologia" },
      {
        name: "description",
        content:
          "Quiz interativo estilo Show do Milhão para o concurso CETESB 2026 (Analista Ambiental – Biologia, banca FCC) com ajudas, rodízio de alternativas e treino de discursiva.",
      },
      { property: "og:title", content: "Show do Milhão – Edição CETESB Biologia" },
      {
        property: "og:description",
        content:
          "Teste seus conhecimentos para o concurso CETESB 2026 com escala de R$ 1 mil a R$ 1 milhão, justificativas técnicas e treino de redação FCC.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type FasePartida = "jogando" | "respondida" | "parou" | "errou" | "vitoria";

const MODOS: { id: ModoEstudo; label: string }[] = [
  { id: "completo", label: "Completo" },
  { id: "especificas", label: "Específicas Biologia" },
  { id: "basicos", label: "Conhecimentos Básicos" },
  { id: "discursiva", label: "Treino Discursiva (FCC)" },
];

function Index() {
  const questaoRef = useRef<HTMLDivElement>(null);
  const [modo, setModo] = useState<ModoEstudo>("completo");
  const [trilhaAtiva, setTrilhaAtiva] = useState(false);
  const [mudo, setMudo] = useState(false);
  const [stats, setStats] = useState<StudyStorage>({ porQuestao: {}, porSubtema: {} });

  const [passo, setPasso] = useState(1);
  const [fase, setFase] = useState<FasePartida>("jogando");
  const [usadas, setUsadas] = useState<Set<string>>(() => new Set());
  const [atual, setAtual] = useState<QuestaoEmbaralhada | null>(null);
  const [selecionada, setSelecionada] = useState<number | null>(null);
  const [confirmando, setConfirmando] = useState<number | null>(null);
  const [eliminadas, setEliminadas] = useState<number[]>([]);
  const [premioFinal, setPremioFinal] = useState(0);

  // Ajudas (uso único por partida, Pular até 3x)
  const [pulosRestantes, setPulosRestantes] = useState(3);
  const [usouCartas, setUsouCartas] = useState(false);
  const [usouUniversitarios, setUsouUniversitarios] = useState(false);
  const [usouPlacas, setUsouPlacas] = useState(false);

  const [cartasModal, setCartasModal] = useState<CartaOpcao[] | null>(null);
  const [cartaEscolhida, setCartaEscolhida] = useState<number | null>(null);
  const [palpitesUni, setPalpitesUni] = useState<PalpiteUniversitario[] | null>(null);
  const [votosPlacas, setVotosPlacas] = useState<number[] | null>(null);

  const pool = useMemo(() => filtrarPorModo(QUESTIONS, modo), [modo]);
  const degrauAtual = ESCALA_PREMIOS[passo - 1] ?? ESCALA_PREMIOS[0]!;

  const carregarQuestao = useCallback(
    (
      passoAlvo: number,
      usadasAtual: Set<string>,
      statsAtual: StudyStorage,
      modoAlvo: ModoEstudo,
    ) => {
      const base = filtrarPorModo(QUESTIONS, modoAlvo);
      const degrau = ESCALA_PREMIOS[passoAlvo - 1] ?? ESCALA_PREMIOS[0]!;
      const q = escolherProximaQuestao(base, degrau.nivel, usadasAtual, statsAtual);
      if (!q) {
        setAtual(null);
        return;
      }
      const proxUsadas = new Set(usadasAtual);
      proxUsadas.add(q.id);
      setUsadas(proxUsadas);
      setAtual(embaralharAlternativas(q));
      setSelecionada(null);
      setConfirmando(null);
      setEliminadas([]);
      setPalpitesUni(null);
      setVotosPlacas(null);
      setFase("jogando");
    },
    [],
  );

  const iniciarPartida = useCallback(
    (modoAlvo: ModoEstudo, statsBase?: StudyStorage) => {
      const s = statsBase ?? stats;
      setPasso(1);
      setPremioFinal(0);
      setPulosRestantes(3);
      setUsouCartas(false);
      setUsouUniversitarios(false);
      setUsouPlacas(false);
      setCartasModal(null);
      setCartaEscolhida(null);
      carregarQuestao(1, new Set(), s, modoAlvo);
    },
    [carregarQuestao, stats],
  );

  useEffect(() => {
    const loaded = carregarEstatisticas();
    setStats(loaded);
    carregarQuestao(1, new Set(), loaded, "completo");
  }, [carregarQuestao]);

  useEffect(() => {
    questaoRef.current?.scrollIntoView?.({ behavior: "smooth", block: "start" });
  }, [passo]);

  const trocarModo = (novoModo: ModoEstudo) => {
    setTrilhaAtiva(false);
    setModo(novoModo);
    if (novoModo !== "discursiva") {
      iniciarPartida(novoModo);
    }
  };

  const alternarSom = () => {
    const proximo = !mudo;
    setMudo(proximo);
    soundEngine.setMuted(proximo);
  };

  const escolherAlternativa = (idx: number) => {
    if (fase !== "jogando" || eliminadas.includes(idx)) return;
    soundEngine.playSuspense();
    setConfirmando(idx);
  };

  const confirmarResposta = () => {
    if (confirmando === null || !atual) return;
    const escolhida = confirmando;
    setConfirmando(null);
    setSelecionada(escolhida);

    const acertou = escolhida === atual.indiceCorreta;
    const novoStats = registrarResposta(stats, atual.questao, acertou);
    setStats(novoStats);

    if (acertou) {
      if (passo === ESCALA_PREMIOS.length) {
        soundEngine.playVictory();
        setPremioFinal(degrauAtual.acertar);
        setFase("vitoria");
      } else {
        soundEngine.playCorrect();
        setFase("respondida");
      }
    } else {
      soundEngine.playWrong();
      setPremioFinal(degrauAtual.errar);
      setFase("errou");
    }
  };

  const proximaPergunta = () => {
    const proximoPasso = Math.min(passo + 1, ESCALA_PREMIOS.length);
    setPasso(proximoPasso);
    carregarQuestao(proximoPasso, usadas, stats, modo);
  };

  const pararJogo = () => {
    setPremioFinal(degrauAtual.parar);
    setFase("parou");
  };

  const abrirCartas = () => {
    if (usouCartas || fase !== "jogando") return;
    setUsouCartas(true);
    setCartaEscolhida(null);
    setCartasModal(gerarCartas());
  };

  const selecionarCarta = (idx: number) => {
    if (!cartasModal || !atual) return;
    const carta = cartasModal[idx];
    if (!carta) return;
    setCartaEscolhida(idx);
    const erradas = [0, 1, 2, 3, 4].filter(
      (i) => i !== atual.indiceCorreta && !eliminadas.includes(i),
    );
    const embaralhadas = [...erradas].sort(() => Math.random() - 0.5);
    setEliminadas((prev) => [...prev, ...embaralhadas.slice(0, carta.elimina)]);
  };

  const usarUniversitarios = () => {
    if (usouUniversitarios || fase !== "jogando" || !atual) return;
    setUsouUniversitarios(true);
    setPalpitesUni(gerarUniversitarios(atual.indiceCorreta, eliminadas));
  };

  const usarPlacas = () => {
    if (usouPlacas || fase !== "jogando" || !atual) return;
    setUsouPlacas(true);
    setVotosPlacas(gerarPlacas(atual.indiceCorreta, eliminadas));
  };

  const usarPular = () => {
    if (pulosRestantes <= 0 || fase !== "jogando") return;
    setPulosRestantes((p) => p - 1);
    carregarQuestao(passo, usadas, stats, modo);
  };

  const subtemasLista = Object.entries(stats.porSubtema);
  const partidaEmAndamento =
    !trilhaAtiva &&
    modo !== "discursiva" &&
    atual !== null &&
    (fase === "jogando" || fase === "respondida");

  return (
    <div className="min-h-screen flex flex-col">
      {!partidaEmAndamento && (
        <header className="border-b border-gold/30 bg-background/75 backdrop-blur-md sticky top-0 z-30">
          <div className="mx-auto max-w-7xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <p className="w-full text-center font-display text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-gold">
              A VITÓRIA VIRÁ PARA QUEM ACREDITAR NELA
            </p>
            <div className="flex items-center gap-3">
              <div className="gold-bar rounded-xl px-3 py-1.5 font-display text-lg font-bold tracking-wider uppercase shadow">
                R$ 1 MILHÃO
              </div>
              <div>
                <h1 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-gold leading-none">
                  Show do Milhão
                </h1>
                <p className="text-xs text-muted-foreground">
                  Edição CETESB Biologia • Concurso 2026 (FCC)
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <nav aria-label="Modo de estudo" className="flex flex-wrap gap-1.5">
                {MODOS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => trocarModo(m.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      !trilhaAtiva && modo === m.id
                        ? "gold-bar shadow"
                        : "bg-secondary/70 text-foreground/90 border border-border hover:border-gold/60"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setTrilhaAtiva(true)}
                  aria-pressed={trilhaAtiva}
                  className={`rounded-lg px-3 py-1.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    trilhaAtiva
                      ? "gold-bar shadow"
                      : "bg-secondary/70 text-foreground/90 border border-border hover:border-gold/60"
                  }`}
                >
                  Trilha CETESB
                </button>
              </nav>
              <button
                type="button"
                onClick={alternarSom}
                aria-label={mudo ? "Ativar som" : "Silenciar som"}
                className="rounded-lg border border-gold/40 bg-secondary px-3 py-1.5 text-xs font-semibold text-gold hover:bg-secondary/80 cursor-pointer"
              >
                {mudo ? "Som: Mudo" : "Som: Ativo"}
              </button>
            </div>
          </div>
        </header>
      )}

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">
        {trilhaAtiva ? (
          <TrilhaCetesb />
        ) : modo === "discursiva" ? (
          <DiscursivaTrainer />
        ) : pool.length === 0 ? (
          <div className="stage-panel rounded-2xl p-8 text-center max-w-xl mx-auto">
            <h2 className="font-display text-2xl font-bold text-gold uppercase">
              Nenhuma questão cadastrada neste modo
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Adicione questões desta categoria em{" "}
              <code className="text-gold">src/data/questions.ts</code> ou alterne para o modo
              Completo / Específicas Biologia.
            </p>
            <button
              type="button"
              onClick={() => trocarModo("completo")}
              className="gold-bar mt-5 rounded-xl px-5 py-2.5 font-display text-base font-bold uppercase cursor-pointer"
            >
              Voltar ao Modo Completo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-8 flex flex-col gap-4">
              {atual && (
                <div ref={questaoRef} className="stage-panel scroll-mt-32 rounded-2xl p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="rounded-md bg-stage-red px-2.5 py-1 font-bold uppercase tracking-wider text-foreground">
                      Pergunta {passo} • Nível {degrauAtual.nivel}
                    </span>
                    <span className="text-gold font-semibold">
                      {atual.questao.categoria} — {atual.questao.subtema}
                      {atual.questao.disciplinasIntegradas?.length ? " • Interdisciplinar" : ""}
                    </span>
                  </div>
                  <p className="mt-4 text-base sm:text-lg leading-relaxed font-medium text-foreground">
                    {atual.questao.enunciado}
                  </p>
                </div>
              )}

              {palpitesUni && (
                <UniversitariosPanel palpites={palpitesUni} onFechar={() => setPalpitesUni(null)} />
              )}
              {votosPlacas && (
                <PlacasPanel votos={votosPlacas} onFechar={() => setVotosPlacas(null)} />
              )}

              {atual && (
                <div className="flex flex-col gap-2.5">
                  {atual.alternativas.map((texto, idx) => {
                    const eliminada = eliminadas.includes(idx);
                    const revelada =
                      fase === "respondida" || fase === "errou" || fase === "vitoria";
                    const eCorreta = idx === atual.indiceCorreta;
                    const eEscolhida = idx === selecionada;

                    let barClass = "option-bar";
                    if (revelada && eCorreta) barClass = "option-bar-correct";
                    else if (revelada && eEscolhida && !eCorreta) barClass = "option-bar-wrong";

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={fase !== "jogando" || eliminada}
                        onClick={() => escolherAlternativa(idx)}
                        className={`${barClass} w-full rounded-xl px-4 py-3.5 text-left flex items-start gap-3.5 transition-all cursor-pointer disabled:cursor-default ${
                          eliminada ? "opacity-25 line-through" : ""
                        }`}
                      >
                        <span className="gold-bar shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-display text-lg font-bold">
                          {LETRAS[idx]}
                        </span>
                        <span className="text-sm sm:text-base leading-snug text-foreground pt-0.5">
                          {texto}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {fase === "jogando" && (
                <div className="stage-panel rounded-2xl p-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={usouCartas}
                      onClick={abrirCartas}
                      className="rounded-lg border border-gold/50 bg-secondary px-3 py-2 text-xs sm:text-sm font-bold text-gold hover:bg-secondary/80 disabled:opacity-40 cursor-pointer"
                    >
                      Cartas
                    </button>
                    <button
                      type="button"
                      disabled={usouUniversitarios}
                      onClick={usarUniversitarios}
                      className="rounded-lg border border-gold/50 bg-secondary px-3 py-2 text-xs sm:text-sm font-bold text-gold hover:bg-secondary/80 disabled:opacity-40 cursor-pointer"
                    >
                      Universitários
                    </button>
                    <button
                      type="button"
                      disabled={usouPlacas}
                      onClick={usarPlacas}
                      className="rounded-lg border border-gold/50 bg-secondary px-3 py-2 text-xs sm:text-sm font-bold text-gold hover:bg-secondary/80 disabled:opacity-40 cursor-pointer"
                    >
                      Placas
                    </button>
                    <button
                      type="button"
                      disabled={pulosRestantes <= 0}
                      onClick={usarPular}
                      className="rounded-lg border border-gold/50 bg-secondary px-3 py-2 text-xs sm:text-sm font-bold text-gold hover:bg-secondary/80 disabled:opacity-40 cursor-pointer"
                    >
                      Pular ({pulosRestantes})
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={pararJogo}
                    className="rounded-lg bg-stage-red px-4 py-2 font-display text-sm font-bold uppercase tracking-wide text-foreground hover:brightness-110 cursor-pointer"
                  >
                    Parar ({formatarReais(degrauAtual.parar)})
                  </button>
                </div>
              )}

              {(fase === "respondida" || fase === "errou" || fase === "vitoria") && atual && (
                <div className="stage-panel rounded-2xl p-5 border-gold/60">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2
                      className={`font-display text-2xl font-bold uppercase ${
                        fase === "errou" ? "text-destructive" : "text-success"
                      }`}
                    >
                      {fase === "vitoria"
                        ? "Parabéns! Você ganhou R$ 1.000.000!"
                        : fase === "respondida"
                          ? "Certa resposta!"
                          : "Que pena, resposta incorreta!"}
                    </h2>
                    {(fase === "errou" || fase === "vitoria") && (
                      <span className="font-display text-xl font-bold text-gold">
                        Prêmio final: {formatarReais(premioFinal)}
                      </span>
                    )}
                  </div>
                  <div className="mt-3 rounded-xl bg-secondary/60 border border-border p-4">
                    <div className="text-xs font-bold uppercase tracking-wider text-gold">
                      Justificativa Técnica / Base Legal
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground/95">
                      {atual.questao.explicacao}
                    </p>
                    {atual.questao.fonte && (
                      <a
                        href={atual.questao.fonte.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-block text-xs font-semibold text-gold underline underline-offset-4"
                      >
                        Fonte para revisão: {atual.questao.fonte.titulo}
                      </a>
                    )}
                  </div>
                  <div className="mt-4 flex justify-end">
                    {fase === "respondida" ? (
                      <button
                        type="button"
                        onClick={proximaPergunta}
                        className="gold-bar rounded-xl px-6 py-2.5 font-display text-lg font-bold uppercase cursor-pointer"
                      >
                        Próxima Pergunta
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => iniciarPartida(modo)}
                        className="gold-bar rounded-xl px-6 py-2.5 font-display text-lg font-bold uppercase cursor-pointer"
                      >
                        Jogar Novamente
                      </button>
                    )}
                  </div>
                </div>
              )}

              {fase === "parou" && (
                <div className="stage-panel rounded-2xl p-6">
                  <h2 className="font-display text-3xl font-bold uppercase text-gold">
                    Você decidiu parar!
                  </h2>
                  <p className="mt-1 text-base text-foreground">
                    Prêmio conquistado:{" "}
                    <strong className="text-gold">{formatarReais(premioFinal)}</strong>
                  </p>

                  {subtemasLista.length > 0 && (
                    <div className="mt-5">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Desempenho acumulado por subtema
                      </h3>
                      <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {subtemasLista.map(([subtema, s]) => {
                          const pct = Math.round((s.acertos / Math.max(s.tentativas, 1)) * 100);
                          return (
                            <div
                              key={subtema}
                              className="rounded-xl border border-border bg-secondary/50 p-3 flex items-center justify-between"
                            >
                              <span className="text-sm font-medium text-foreground">{subtema}</span>
                              <span className="font-display text-sm font-bold text-gold">
                                {s.acertos}/{s.tentativas} ({pct}%)
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => iniciarPartida(modo)}
                    className="gold-bar mt-6 rounded-xl px-6 py-2.5 font-display text-lg font-bold uppercase cursor-pointer"
                  >
                    Nova Partida
                  </button>
                </div>
              )}
            </section>

            <div className="lg:col-span-4">
              <PrizeLadder passoAtual={passo} degrauAtual={degrauAtual} />
            </div>
          </div>
        )}
      </main>

      {confirmando !== null && atual && (
        <ConfirmAnswerDialog
          letra={LETRAS[confirmando] ?? "A"}
          texto={atual.alternativas[confirmando] ?? ""}
          onConfirm={confirmarResposta}
          onCancel={() => setConfirmando(null)}
        />
      )}

      {cartasModal && (
        <CartasModal
          cartas={cartasModal}
          cartaEscolhida={cartaEscolhida}
          onEscolher={selecionarCarta}
          onFechar={() => setCartasModal(null)}
        />
      )}
    </div>
  );
}
