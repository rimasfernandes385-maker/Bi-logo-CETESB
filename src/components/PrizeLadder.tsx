import { ESCALA_PREMIOS, formatarReais, type DegrauPremio } from "@/lib/game-engine";

interface PrizeLadderProps {
  passoAtual: number;
  degrauAtual: DegrauPremio;
}

const GRUPOS = [
  { nivel: 4, titulo: "Pergunta Final" },
  { nivel: 3, titulo: "Nível 3" },
  { nivel: 2, titulo: "Nível 2" },
  { nivel: 1, titulo: "Nível 1" },
] as const;

export function PrizeLadder({ passoAtual, degrauAtual }: PrizeLadderProps) {
  return (
    <aside className="stage-panel rounded-2xl p-4 flex flex-col gap-4">
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl border border-success/50 bg-success/15 px-2 py-2.5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-success">
            Acertar
          </div>
          <div className="font-display text-base sm:text-lg font-bold text-foreground">
            {formatarReais(degrauAtual.acertar)}
          </div>
        </div>
        <div className="rounded-xl border border-gold/50 bg-gold/15 px-2 py-2.5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-gold">
            Parar
          </div>
          <div className="font-display text-base sm:text-lg font-bold text-foreground">
            {formatarReais(degrauAtual.parar)}
          </div>
        </div>
        <div className="rounded-xl border border-destructive/50 bg-destructive/15 px-2 py-2.5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-destructive">
            Errar
          </div>
          <div className="font-display text-base sm:text-lg font-bold text-foreground">
            {formatarReais(degrauAtual.errar)}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {GRUPOS.map((grupo) => {
          const itens = ESCALA_PREMIOS.filter((d) => d.nivel === grupo.nivel).reverse();
          return (
            <div key={grupo.nivel} className="flex flex-col gap-1">
              <div className="text-[11px] font-semibold uppercase tracking-widest text-gold/80 px-1">
                {grupo.titulo}
              </div>
              {itens.map((degrau) => {
                const ativo = degrau.passo === passoAtual;
                const concluido = degrau.passo < passoAtual;
                return (
                  <div
                    key={degrau.passo}
                    className={`flex items-center justify-between rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                      ativo
                        ? "gold-bar font-bold shadow-md"
                        : concluido
                          ? "bg-success/20 text-success border border-success/30"
                          : "bg-secondary/45 text-foreground/80 border border-border/50"
                    }`}
                  >
                    <span className="font-display tracking-wide">#{degrau.passo}</span>
                    <span className="font-display tracking-wide">
                      {formatarReais(degrau.acertar)}
                    </span>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </aside>
  );
}