import type { NivelQuestao, Questao } from "@/data/questions";

export type ModoEstudo = "completo" | "especificas" | "basicos" | "discursiva";

export interface DegrauPremio {
  passo: number;
  nivel: NivelQuestao;
  acertar: number;
  parar: number;
  errar: number;
}

export const ESCALA_PREMIOS: DegrauPremio[] = [
  { passo: 1, nivel: 1, acertar: 1000, parar: 0, errar: 0 },
  { passo: 2, nivel: 1, acertar: 2000, parar: 1000, errar: 500 },
  { passo: 3, nivel: 1, acertar: 3000, parar: 2000, errar: 1000 },
  { passo: 4, nivel: 1, acertar: 4000, parar: 3000, errar: 1500 },
  { passo: 5, nivel: 1, acertar: 5000, parar: 4000, errar: 2000 },
  { passo: 6, nivel: 2, acertar: 10000, parar: 5000, errar: 2500 },
  { passo: 7, nivel: 2, acertar: 20000, parar: 10000, errar: 5000 },
  { passo: 8, nivel: 2, acertar: 30000, parar: 20000, errar: 10000 },
  { passo: 9, nivel: 2, acertar: 40000, parar: 30000, errar: 15000 },
  { passo: 10, nivel: 2, acertar: 50000, parar: 40000, errar: 20000 },
  { passo: 11, nivel: 3, acertar: 100000, parar: 50000, errar: 25000 },
  { passo: 12, nivel: 3, acertar: 200000, parar: 100000, errar: 50000 },
  { passo: 13, nivel: 3, acertar: 300000, parar: 200000, errar: 100000 },
  { passo: 14, nivel: 3, acertar: 400000, parar: 300000, errar: 150000 },
  { passo: 15, nivel: 3, acertar: 500000, parar: 400000, errar: 200000 },
  { passo: 16, nivel: 4, acertar: 1000000, parar: 500000, errar: 0 },
];

export const LETRAS = ["A", "B", "C", "D", "E"] as const;

export interface QuestaoEmbaralhada {
  questao: Questao;
  alternativas: string[];
  indiceCorreta: number;
}

export function formatarReais(valor: number): string {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

export function embaralharAlternativas(
  questao: Questao,
  rng: () => number = Math.random,
): QuestaoEmbaralhada {
  const itens = questao.alternativas.map((texto, idx) => ({
    texto,
    correta: idx === questao.indiceCorreta,
  }));

  for (let i = itens.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const atual = itens[i];
    const alvo = itens[j];
    if (atual && alvo) {
      itens[i] = alvo;
      itens[j] = atual;
    }
  }

  const indiceCorreta = itens.findIndex((item) => item.correta);
  return {
    questao,
    alternativas: itens.map((item) => item.texto),
    indiceCorreta: indiceCorreta === -1 ? 0 : indiceCorreta,
  };
}

export interface QuestionHistoryItem {
  tentativas: number;
  acertos: number;
  ultimoAcerto: boolean;
}

export interface SubtemaStat {
  tentativas: number;
  acertos: number;
}

export interface StudyStorage {
  porQuestao: Record<string, QuestionHistoryItem>;
  porSubtema: Record<string, SubtemaStat>;
}

const STORAGE_KEY = "cetesb_show_milhao_stats_v1";

export function carregarEstatisticas(): StudyStorage {
  if (typeof window === "undefined") {
    return { porQuestao: {}, porSubtema: {} };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { porQuestao: {}, porSubtema: {} };
    const parsed = JSON.parse(raw) as Partial<StudyStorage>;
    return {
      porQuestao: parsed.porQuestao ?? {},
      porSubtema: parsed.porSubtema ?? {},
    };
  } catch {
    return { porQuestao: {}, porSubtema: {} };
  }
}

export function registrarResposta(
  atual: StudyStorage,
  questao: Questao,
  acertou: boolean,
): StudyStorage {
  const prevQ = atual.porQuestao[questao.id] ?? {
    tentativas: 0,
    acertos: 0,
    ultimoAcerto: false,
  };
  const prevSub = atual.porSubtema[questao.subtema] ?? { tentativas: 0, acertos: 0 };

  const proximo: StudyStorage = {
    porQuestao: {
      ...atual.porQuestao,
      [questao.id]: {
        tentativas: prevQ.tentativas + 1,
        acertos: prevQ.acertos + (acertou ? 1 : 0),
        ultimoAcerto: acertou,
      },
    },
    porSubtema: {
      ...atual.porSubtema,
      [questao.subtema]: {
        tentativas: prevSub.tentativas + 1,
        acertos: prevSub.acertos + (acertou ? 1 : 0),
      },
    },
  };

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(proximo));
    } catch {
      // ignore storage quota errors
    }
  }
  return proximo;
}

export function filtrarPorModo(questoes: Questao[], modo: ModoEstudo): Questao[] {
  if (modo === "especificas") {
    return questoes.filter((q) => q.categoria === "Conhecimentos Específicos - Biologia");
  }
  if (modo === "basicos") {
    return questoes.filter((q) => q.categoria !== "Conhecimentos Específicos - Biologia");
  }
  return questoes;
}

/**
 * Seleciona a próxima questão priorizando:
 * 1) Mesmo nível e ainda não usada na partida
 * 2) Questões nunca respondidas ou erradas na última tentativa
 */
export function escolherProximaQuestao(
  pool: Questao[],
  nivel: NivelQuestao,
  usadasNaPartida: Set<string>,
  stats: StudyStorage,
): Questao | null {
  if (pool.length === 0) return null;

  const candidatasNivel = pool.filter((q) => q.nivel === nivel && !usadasNaPartida.has(q.id));
  const candidatasFallback = pool.filter((q) => !usadasNaPartida.has(q.id));
  const base =
    candidatasNivel.length > 0
      ? candidatasNivel
      : candidatasFallback.length > 0
        ? candidatasFallback
        : pool.filter((q) => q.nivel === nivel).length > 0
          ? pool.filter((q) => q.nivel === nivel)
          : pool;

  const pontuar = (q: Questao) => {
    const hist = stats.porQuestao[q.id];
    if (!hist) return 0; // nunca respondida: prioridade máxima
    if (!hist.ultimoAcerto) return 1; // errou por último: alta prioridade
    return 2 + hist.acertos; // já acertou: menor prioridade
  };

  const ordenadas = [...base].sort((a, b) => pontuar(a) - pontuar(b));
  const melhorNota = pontuar(ordenadas[0]!);
  const empatadas = ordenadas.filter((q) => pontuar(q) === melhorNota);
  const escolhida = empatadas[Math.floor(Math.random() * empatadas.length)];
  return escolhida ?? ordenadas[0] ?? null;
}

export interface CartaOpcao {
  rotulo: "K" | "A" | "2" | "3";
  nome: string;
  elimina: number;
}

export function gerarCartas(): CartaOpcao[] {
  const cartas: CartaOpcao[] = [
    { rotulo: "K", nome: "Rei", elimina: 3 },
    { rotulo: "A", nome: "Ás", elimina: 1 },
    { rotulo: "2", nome: "Dois", elimina: 2 },
    { rotulo: "3", nome: "Três", elimina: 3 },
  ];
  for (let i = cartas.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const a = cartas[i];
    const b = cartas[j];
    if (a && b) {
      cartas[i] = b;
      cartas[j] = a;
    }
  }
  return cartas;
}

export interface PalpiteUniversitario {
  nome: string;
  curso: string;
  letraIndex: number;
  confianca: number;
}

export function gerarUniversitarios(
  indiceCorreta: number,
  eliminadas: number[],
): PalpiteUniversitario[] {
  const disponiveis = [0, 1, 2, 3, 4].filter((i) => !eliminadas.includes(i));
  const erradas = disponiveis.filter((i) => i !== indiceCorreta);
  const perfis = [
    { nome: "Marina", curso: "Biologia – USP", chanceAcerto: 0.85 },
    { nome: "Lucas", curso: "Eng. Ambiental – UNESP", chanceAcerto: 0.72 },
    { nome: "Rafael", curso: "Ecologia – UNICAMP", chanceAcerto: 0.65 },
  ];

  return perfis.map((p) => {
    const acerta = Math.random() < p.chanceAcerto || erradas.length === 0;
    const letraIndex = acerta
      ? indiceCorreta
      : (erradas[Math.floor(Math.random() * erradas.length)] ?? indiceCorreta);
    const confianca = acerta
      ? 68 + Math.floor(Math.random() * 27)
      : 42 + Math.floor(Math.random() * 25);
    return { nome: p.nome, curso: p.curso, letraIndex, confianca };
  });
}

export function gerarPlacas(indiceCorreta: number, eliminadas: number[]): number[] {
  const votos = [0, 0, 0, 0, 0];
  const disponiveis = [0, 1, 2, 3, 4].filter((i) => !eliminadas.includes(i));
  const total = 100;
  const pesoCorreta = 46 + Math.floor(Math.random() * 24);
  votos[indiceCorreta] = pesoCorreta;

  let restante = total - pesoCorreta;
  const outras = disponiveis.filter((i) => i !== indiceCorreta);
  outras.forEach((idx, pos) => {
    if (pos === outras.length - 1) {
      votos[idx] = restante;
    } else {
      const fatia = Math.floor(Math.random() * (restante + 1) * 0.6);
      votos[idx] = fatia;
      restante -= fatia;
    }
  });
  return votos;
}