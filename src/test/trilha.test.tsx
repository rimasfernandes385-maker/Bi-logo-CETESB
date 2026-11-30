import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TrilhaCetesb } from "@/components/TrilhaCetesb";

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  vi.useRealTimers();
});

function iniciarAmericaDoSul() {
  fireEvent.click(screen.getByRole("button", { name: "Vencer América do Sul" }));
}

describe("Trilha CETESB", () => {
  it("mostra o mapa-múndi, permite trocar continente e inicia o destino selecionado", () => {
    render(<TrilhaCetesb />);

    expect(screen.getByText(/Escolha um continente para vencer/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Vencer América do Sul" })).toBeEnabled();

    fireEvent.click(screen.getByRole("button", { name: "África" }));
    expect(screen.getByRole("button", { name: "Vencer África" })).toBeEnabled();
    expect(screen.getByText("Quênia · Savana & Parques")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "América do Sul" }));
    expect(screen.getByText("Brasil · Floresta Amazônica")).toBeInTheDocument();
    iniciarAmericaDoSul();

    expect(screen.getByText(/MISSÃO · AMÉRICA DO SUL/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Fase 1 · Reserva Legal — a bifurcação amazônica/i),
    ).toBeInTheDocument();
    expect(screen.getByText("00:20")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Inimigo: Kroc do Desmate/i })).toBeInTheDocument();
  });

  it("permite pular o contra-ataque e avançar após acertar", async () => {
    render(<TrilhaCetesb />);
    iniciarAmericaDoSul();

    fireEvent.click(screen.getByRole("button", { name: /35% da área do imóvel/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/Kroc do Desmate ataca/i);

    fireEvent.click(screen.getByRole("button", { name: /Pular/i }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /80% da área do imóvel/i })).toBeEnabled();

    fireEvent.click(screen.getByRole("button", { name: /80% da área do imóvel/i }));
    expect(screen.getByText(/Você superou Kroc do Desmate/i)).toBeInTheDocument();
    expect(screen.getByText(/A regra geral para imóvel rural/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Lei nº 12\.651\/2012/i })).toHaveAttribute(
      "href",
      "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12651.htm",
    );
    fireEvent.click(screen.getByRole("button", { name: /Próxima fase/i }));
    await waitFor(() => {
      expect(screen.getByText(/Fase 2 · A placa da primeira licença/i)).toBeInTheDocument();
    });
  });

  it("permite usar o desvio para escapar do contra-ataque", () => {
    render(<TrilhaCetesb />);
    iniciarAmericaDoSul();

    fireEvent.click(screen.getByRole("button", { name: /35% da área do imóvel/i }));
    fireEvent.click(screen.getByRole("button", { name: /Desviar/i }));

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /80% da área do imóvel/i })).toBeEnabled();
  });

  it("remove uma vida quando o jogador não evita o contra-ataque em quatro segundos", () => {
    vi.useFakeTimers();
    render(<TrilhaCetesb />);
    iniciarAmericaDoSul();

    fireEvent.click(screen.getByRole("button", { name: /35% da área do imóvel/i }));
    for (let second = 0; second < 4; second += 1) {
      act(() => {
        vi.advanceTimersByTime(1_000);
      });
    }

    expect(screen.getByLabelText("2 vidas restantes")).toBeInTheDocument();
    expect(screen.getByText(/Você perdeu uma vida/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /80% da área do imóvel/i })).toBeEnabled();
  });

  it("aplica dano e reinicia o cronômetro quando o tempo da pergunta acaba", () => {
    vi.useFakeTimers();
    render(<TrilhaCetesb />);
    iniciarAmericaDoSul();

    for (let second = 0; second < 20; second += 1) {
      act(() => {
        vi.advanceTimersByTime(1_000);
      });
    }

    expect(screen.getByText(/O tempo acabou!/i)).toBeInTheDocument();
    expect(screen.getByLabelText("2 vidas restantes")).toBeInTheDocument();
    expect(screen.getByText("00:20")).toBeInTheDocument();
  });
});
