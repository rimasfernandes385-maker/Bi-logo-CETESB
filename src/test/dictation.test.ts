import { describe, expect, it } from "vitest";
import { anexarTranscricao, estimarLinhasRedacao, normalizarComandosDeVoz } from "@/lib/dictation";

describe("ditado da redação", () => {
  it("converte comandos falados em pontuação", () => {
    expect(
      normalizarComandosDeVoz("A restauração ecológica vírgula pode reduzir a erosão ponto final"),
    ).toBe("A restauração ecológica, pode reduzir a erosão.");
  });

  it("reconhece sinais, parágrafos e pontuação falados em conjunto", () => {
    expect(
      normalizarComandosDeVoz(
        "A escolha ponto e vírgula é complexa dois pontos há riscos ponto de interrogação",
      ),
    ).toBe("A escolha; é complexa: há riscos?");
    expect(normalizarComandosDeVoz("Texto novo parágrafo conclusão reticências")).toBe(
      "Texto\n\nconclusão...",
    );
  });

  it("anexa a fala sem inserir espaço antes de vírgula ou ponto", () => {
    expect(
      anexarTranscricao("A tese é relevante", "vírgula mas precisa de dados ponto final"),
    ).toBe("A tese é relevante, mas precisa de dados.");
  });

  it("mantém quebra de parágrafo ao inserir texto ditado", () => {
    expect(anexarTranscricao("Introdução", "novo parágrafo Desenvolvimento")).toBe(
      "Introdução\n\nDesenvolvimento",
    );
  });

  it("estima linhas e considera as quebras manuais", () => {
    expect(estimarLinhasRedacao("a".repeat(150))).toBe(2);
    expect(estimarLinhasRedacao(`${"a".repeat(76)}\nb`)).toBe(3);
    expect(estimarLinhasRedacao("")).toBe(0);
  });
});
