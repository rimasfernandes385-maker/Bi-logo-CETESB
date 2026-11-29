import { describe, expect, it } from "vitest";
import { QUESTIONS } from "@/data/questions";
import {
  ESCALA_PREMIOS,
  embaralharAlternativas,
  escolherProximaQuestao,
  type StudyStorage,
} from "@/lib/game-engine";

describe("Show do Milhão CETESB - regras do jogo", () => {
  it("embaralha alternativas preservando exatamente o texto da resposta correta", () => {
    const questao = QUESTIONS[0]!;
    const textoCorretoOriginal = questao.alternativas[questao.indiceCorreta];
    const embaralhada = embaralharAlternativas(questao, () => 0.15);

    expect(embaralhada.alternativas).toHaveLength(5);
    expect(embaralhada.alternativas[embaralhada.indiceCorreta]).toBe(textoCorretoOriginal);
  });

  it("define prêmio de erro como metade do acumulado e zero na pergunta de R$ 1 milhão", () => {
    const passo10 = ESCALA_PREMIOS[9]!;
    expect(passo10.acertar).toBe(50000);
    expect(passo10.parar).toBe(40000);
    expect(passo10.errar).toBe(20000);

    const perguntaFinal = ESCALA_PREMIOS[15]!;
    expect(perguntaFinal.acertar).toBe(1000000);
    expect(perguntaFinal.parar).toBe(500000);
    expect(perguntaFinal.errar).toBe(0);
  });

  it("inclui o lote diário de 50 questões com cobertura por disciplina e fontes", () => {
    const lote = QUESTIONS.filter((questao) => questao.id.startsWith("cetesb-dia1-"));
    expect(lote).toHaveLength(50);
    expect(lote.filter((questao) => questao.categoria === "Língua Portuguesa")).toHaveLength(8);
    expect(lote.filter((questao) => questao.categoria === "Raciocínio Lógico")).toHaveLength(8);
    expect(lote.filter((questao) => questao.categoria === "Informática")).toHaveLength(8);
    expect(lote.filter((questao) => questao.categoria === "Administração Pública")).toHaveLength(8);
    expect(
      lote.filter((questao) => questao.categoria === "Conhecimentos Específicos - Biologia"),
    ).toHaveLength(18);
    expect(lote.every((questao) => questao.fonte && questao.alternativas.length === 5)).toBe(true);
    expect(lote.filter((questao) => questao.disciplinasIntegradas?.length)).not.toHaveLength(0);
  });

  it("prioriza questões nunca respondidas ou erradas anteriormente", () => {
    const n1 = QUESTIONS.filter((q) => q.nivel === 1);
    const primeira = n1[0]!;
    const segunda = n1[1]!;

    const stats: StudyStorage = {
      porQuestao: Object.fromEntries(
        n1
          .filter((questao) => questao.id !== segunda.id)
          .map((questao) => [questao.id, { tentativas: 2, acertos: 2, ultimoAcerto: true }]),
      ),
      porSubtema: {},
    };

    const escolhida = escolherProximaQuestao(QUESTIONS, 1, new Set(), stats);
    expect(escolhida?.id).toBe(segunda.id);
  });
});
