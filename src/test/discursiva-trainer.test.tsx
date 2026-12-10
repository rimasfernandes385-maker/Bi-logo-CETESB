import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { DiscursivaTrainer } from "@/components/DiscursivaTrainer";

afterEach(cleanup);

describe("modo Redação", () => {
  it("exibe o campo de texto, a faixa de linhas, o ditado e os critérios FCC", () => {
    render(<DiscursivaTrainer />);

    expect(screen.getByRole("textbox", { name: "Sua redação" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Gravar e transcrever" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cronômetro" })).toBeInTheDocument();
    expect(screen.getByText("Recorte temático")).toBeInTheDocument();
    expect(screen.getByText("Morfossintaxe")).toBeInTheDocument();
    expect(screen.getByText(/o edital prevê de 20 a 30 linhas/i)).toBeInTheDocument();
  });
});
