import { LETRAS, type CartaOpcao, type PalpiteUniversitario } from "@/lib/game-engine";

interface ConfirmDialogProps {
  letra: string;
  texto: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmAnswerDialog({ letra, texto, onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        className="stage-panel w-full max-w-md rounded-2xl p-6 text-center"
      >
        <div className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Confirmação</div>
        <h2 id="confirm-title" className="mt-2 font-display text-3xl font-bold text-foreground">
          Você está certo disso?
        </h2>
        <p className="mt-3 rounded-xl border border-gold/40 bg-secondary/60 p-3 text-sm text-foreground text-left">
          <span className="font-display font-bold text-gold mr-2">Alternativa {letra}:</span>
          {texto}
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-border bg-secondary px-4 py-3 font-display text-lg font-bold uppercase tracking-wide text-foreground hover:bg-secondary/80 cursor-pointer"
          >
            Não
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="gold-bar rounded-xl px-4 py-3 font-display text-lg font-bold uppercase tracking-wide shadow-md hover:brightness-105 cursor-pointer"
          >
            Sim
          </button>
        </div>
      </div>
    </div>
  );
}

interface CartasModalProps {
  cartas: CartaOpcao[];
  cartaEscolhida: number | null;
  onEscolher: (index: number) => void;
  onFechar: () => void;
}

export function CartasModal({ cartas, cartaEscolhida, onEscolher, onFechar }: CartasModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
      <div role="dialog" aria-modal="true" className="stage-panel w-full max-w-lg rounded-2xl p-6">
        <h2 className="font-display text-2xl font-bold text-gold text-center uppercase">
          Ajuda das Cartas
        </h2>
        <p className="mt-1 text-center text-sm text-muted-foreground">
          Escolha uma carta para eliminar alternativas incorretas (Ás = 1, 2 = 2, 3 ou Rei = 3).
        </p>
        <div className="mt-5 grid grid-cols-4 gap-3">
          {cartas.map((carta, idx) => {
            const virada = cartaEscolhida !== null;
            const selecionada = cartaEscolhida === idx;
            return (
              <button
                key={idx}
                type="button"
                disabled={virada}
                onClick={() => onEscolher(idx)}
                className={`aspect-[3/4] rounded-xl border-2 flex flex-col items-center justify-center transition-transform cursor-pointer disabled:cursor-default ${
                  selecionada
                    ? "gold-bar border-foreground scale-105"
                    : virada
                      ? "bg-secondary/60 border-border text-muted-foreground"
                      : "bg-stage-red border-gold hover:-translate-y-1 text-foreground"
                }`}
              >
                {virada ? (
                  <>
                    <span className="font-display text-3xl font-bold">{carta.rotulo}</span>
                    <span className="text-xs font-semibold">-{carta.elimina}</span>
                  </>
                ) : (
                  <span className="font-display text-2xl font-bold text-gold">?</span>
                )}
              </button>
            );
          })}
        </div>
        {cartaEscolhida !== null && (
          <div className="mt-5 text-center">
            <p className="text-sm font-semibold text-foreground">
              Você tirou{" "}
              <span className="text-gold">{cartas[cartaEscolhida]?.nome}</span> —{" "}
              {cartas[cartaEscolhida]?.elimina} alternativa(s) errada(s) eliminada(s)!
            </p>
            <button
              type="button"
              onClick={onFechar}
              className="gold-bar mt-3 rounded-xl px-6 py-2 font-display text-base font-bold uppercase cursor-pointer"
            >
              Voltar à pergunta
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function UniversitariosPanel({
  palpites,
  onFechar,
}: {
  palpites: PalpiteUniversitario[];
  onFechar: () => void;
}) {
  return (
    <div className="stage-panel rounded-xl p-4 border-gold/60">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-bold uppercase text-gold">
          Opinião dos Universitários
        </h3>
        <button
          type="button"
          onClick={onFechar}
          className="text-xs text-muted-foreground hover:text-foreground cursor-pointer"
        >
          Ocultar
        </button>
      </div>
      <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {palpites.map((p) => (
          <div key={p.nome} className="rounded-lg bg-secondary/60 border border-border p-3">
            <div className="font-semibold text-foreground">{p.nome}</div>
            <div className="text-xs text-muted-foreground">{p.curso}</div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="font-display text-xl font-bold text-gold">
                Letra {LETRAS[p.letraIndex]}
              </span>
              <span className="text-xs font-semibold text-success">{p.confianca}% confiança</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PlacasPanel({ votos, onFechar }: { votos: number[]; onFechar: () => void }) {
  return (
    <div className="stage-panel rounded-xl p-4 border-gold/60">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-bold uppercase text-gold">
          Placas da Plateia
        </h3>
        <button
          type="button"
          onClick={onFechar}
          className="text-xs text-muted-foreground hover:text-foreground cursor-pointer"
        >
          Ocultar
        </button>
      </div>
      <div className="mt-3 grid grid-cols-5 gap-2 items-end h-28">
        {LETRAS.map((letra, idx) => {
          const pct = votos[idx] ?? 0;
          return (
            <div key={letra} className="flex flex-col items-center gap-1 h-full justify-end">
              <span className="text-xs font-bold text-gold">{pct}%</span>
              <div className="w-full max-w-10 rounded-t-md bg-secondary/70 h-20 flex items-end overflow-hidden border border-border">
                <div
                  className="w-full gold-bar transition-all"
                  style={{ height: `${Math.max(pct, 4)}%` }}
                />
              </div>
              <span className="font-display text-sm font-bold text-foreground">{letra}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}