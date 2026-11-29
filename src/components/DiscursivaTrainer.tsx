import { useEffect, useState } from "react";
import { CRITERIOS_FCC, TEMAS_DISCURSIVA } from "@/data/essays";

export function DiscursivaTrainer() {
  const [temaId, setTemaId] = useState(TEMAS_DISCURSIVA[0]?.id ?? "");
  const [texto, setTexto] = useState("");
  const [segundos, setSegundos] = useState(0);
  const [cronometroAtivo, setCronometroAtivo] = useState(false);
  const [criteriosMarcados, setCriteriosMarcados] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!cronometroAtivo) return;
    const id = window.setInterval(() => setSegundos((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [cronometroAtivo]);

  const temaAtual = TEMAS_DISCURSIVA.find((t) => t.id === temaId) ?? TEMAS_DISCURSIVA[0]!;
  const caracteres = texto.length;
  const linhasPorQuebra = texto.trim() === "" ? 0 : texto.split("\n").length;
  const linhasEstimadas = Math.max(linhasPorQuebra, Math.ceil(caracteres / 75));
  const naFaixaIdeal = linhasEstimadas >= 20 && linhasEstimadas <= 30;

  const mm = String(Math.floor(segundos / 60)).padStart(2, "0");
  const ss = String(segundos % 60).padStart(2, "0");

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div className="lg:col-span-8 flex flex-col gap-4">
        <div className="stage-panel rounded-2xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-gold">
                Treino Discursiva • Padrão FCC (20 a 30 linhas)
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold text-foreground">
                {temaAtual.titulo}
              </h2>
            </div>
            <select
              aria-label="Selecionar tema de redação"
              value={temaAtual.id}
              onChange={(e) => setTemaId(e.target.value)}
              className="rounded-xl border border-gold/50 bg-secondary px-3 py-2 text-sm text-foreground"
            >
              {TEMAS_DISCURSIVA.map((t, idx) => (
                <option key={t.id} value={t.id}>
                  Tema {idx + 1}: {t.titulo}
                </option>
              ))}
            </select>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-foreground/90">{temaAtual.comando}</p>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
            {temaAtual.textosApoio.map((apoio) => (
              <div
                key={apoio.fonte}
                className="rounded-xl border border-border bg-secondary/50 p-3 text-xs leading-relaxed"
              >
                <div className="font-bold text-gold mb-1">{apoio.fonte}</div>
                <p className="text-foreground/85">{apoio.trecho}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="stage-panel rounded-2xl p-5 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <div className="flex items-center gap-3">
              <span
                className={`font-display text-base font-bold ${
                  naFaixaIdeal ? "text-success" : "text-gold"
                }`}
              >
                {linhasEstimadas} / 20–30 linhas estimadas
              </span>
              <span className="text-muted-foreground">{caracteres} caracteres</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-bold text-foreground tabular-nums">
                {mm}:{ss}
              </span>
              <button
                type="button"
                onClick={() => setCronometroAtivo((v) => !v)}
                className="rounded-lg border border-gold/50 bg-secondary px-3 py-1 text-xs font-semibold text-foreground hover:bg-secondary/80 cursor-pointer"
              >
                {cronometroAtivo ? "Pausar" : "Cronômetro"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setCronometroAtivo(false);
                  setSegundos(0);
                }}
                className="rounded-lg border border-border bg-secondary/60 px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
              >
                Zerar
              </button>
            </div>
          </div>

          <textarea
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            rows={15}
            placeholder="Redija sua dissertação argumentativa aqui (padrão FCC: 20 a 30 linhas)..."
            className="w-full rounded-xl border border-gold/40 bg-background/70 p-4 text-sm leading-7 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold"
          />
        </div>
      </div>

      <aside className="lg:col-span-4 stage-panel rounded-2xl p-5 h-fit flex flex-col gap-3">
        <h3 className="font-display text-xl font-bold uppercase text-gold">
          Critérios de Avaliação (Edital FCC)
        </h3>
        <p className="text-xs text-muted-foreground">
          Faça sua autoavaliação marcando os critérios atendidos no rascunho:
        </p>
        <div className="flex flex-col gap-2.5">
          {CRITERIOS_FCC.map((c) => {
            const checked = Boolean(criteriosMarcados[c.nome]);
            return (
              <label
                key={c.nome}
                className={`rounded-xl border p-3 flex items-start gap-3 cursor-pointer transition-colors ${
                  checked ? "border-success/60 bg-success/15" : "border-border bg-secondary/45"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() =>
                    setCriteriosMarcados((prev) => ({ ...prev, [c.nome]: !prev[c.nome] }))
                  }
                  className="mt-1 accent-gold"
                />
                <div>
                  <div className="text-sm font-bold text-foreground">{c.nome}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{c.descricao}</div>
                </div>
              </label>
            );
          })}
        </div>
      </aside>
    </section>
  );
}