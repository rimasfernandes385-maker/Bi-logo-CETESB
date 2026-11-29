import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { TrilhaCetesb } from "@/components/TrilhaCetesb";

beforeEach(() => {
  window.localStorage.clear();
});

describe("Trilha CETESB", () => {
  it("dá feedback imediato e permite seguir para a próxima fase", () => {
    render(<TrilhaCetesb />);

    expect(
      screen.getByText(/Imóvel rural em área de florestas da Amazônia Legal/i),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /80% da área do imóvel/i }));
    expect(screen.getByText(/Caminho certo/i)).toBeInTheDocument();
    const alternativaCorretaFase1 = screen.getByRole("button", {
      name: /80% da área do imóvel/i,
    });
    const posicaoFase1 = Array.from(
      alternativaCorretaFase1.parentElement!.querySelectorAll("button"),
    ).indexOf(alternativaCorretaFase1);

    fireEvent.click(screen.getByRole("button", { name: /Avançar/i }));
    expect(screen.getByText(/Fase 2 · A placa da primeira licença/i)).toBeInTheDocument();
    const alternativaCorretaFase2 = screen.getByRole("button", { name: /Licença Prévia/i });
    const posicaoFase2 = Array.from(
      alternativaCorretaFase2.parentElement!.querySelectorAll("button"),
    ).indexOf(alternativaCorretaFase2);
    expect(posicaoFase2).not.toBe(posicaoFase1);
  });

  it("explica quando a escolha está errada e mostra a resposta correta", () => {
    render(<TrilhaCetesb />);

    fireEvent.click(screen.getByRole("button", { name: /20% da área do imóvel/i }));
    expect(screen.getByText(/Essa rota não leva ao destino/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /80% da área do imóvel/i })).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: /Tentar de novo/i }));
    expect(screen.getByRole("button", { name: /80% da área do imóvel/i })).toBeEnabled();
    fireEvent.click(screen.getByRole("button", { name: /80% da área do imóvel/i }));
    fireEvent.click(screen.getByRole("button", { name: /Avançar/i }));
    expect(screen.getByText(/Fase 2 · A placa da primeira licença/i)).toBeInTheDocument();
  });
});
