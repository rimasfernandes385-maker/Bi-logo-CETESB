import { Compass, Flag, Play, ShieldAlert, Star } from "lucide-react";
import { TRILHA_CONTINENTES, type TrilhaContinente } from "@/data/trilha";

interface TrilhaWorldMapProps {
  selecionadoId: string;
  vencidos: string[];
  onSelecionar: (id: string) => void;
  onIniciar: (continente: TrilhaContinente) => void;
}

export function TrilhaWorldMap({
  selecionadoId,
  vencidos,
  onSelecionar,
  onIniciar,
}: TrilhaWorldMapProps) {
  const selecionado =
    TRILHA_CONTINENTES.find((c) => c.id === selecionadoId) ?? TRILHA_CONTINENTES[0]!;
  const jaVencido = vencidos.includes(selecionado.id);

  return (
    <section className="trail-game mx-auto w-full max-w-5xl" aria-label="Mapa-múndi da Trilha CETESB">
      <div className="trail-hud">
        <div>
          <span className="trail-hud-label">SUPER BIÓLOGO WORLD · MAPA-MÚNDI</span>
          <span className="trail-hud-world">Escolha um continente para vencer</span>
        </div>
        <div className="trail-hud-stats">
          <span className="trail-hud-score">
            <Flag size={16} aria-hidden="true" /> {vencidos.length}/{TRILHA_CONTINENTES.length}{" "}
            CONQUISTADOS
          </span>
        </div>
      </div>

      <div className="trail-world-canvas">
        <div className="trail-ocean-waves" aria-hidden="true" />

        <svg
          className="trail-world-svg"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon className="trail-land" points="10,16 32,14 35,34 23,44 13,34" />
          <polygon className="trail-land" points="21,49 35,51 36,77 27,89 19,70" />
          <polygon className="trail-land" points="44,16 64,15 65,36 46,35" />
          <polygon className="trail-land" points="44,41 62,42 63,75 51,83 43,62" />
          <polygon className="trail-land" points="66,18 92,20 90,48 68,46" />
          <polygon className="trail-land" points="73,61 91,63 90,82 74,80" />

          <polyline
            className="trail-map-path"
            points={TRILHA_CONTINENTES.map((c) => `${c.x},${c.y}`).join(" ")}
          />
        </svg>

        {TRILHA_CONTINENTES.map((continente) => {
          const ativo = continente.id === selecionado.id;
          const vencido = vencidos.includes(continente.id);
          return (
            <button
              key={continente.id}
              type="button"
              onClick={() => onSelecionar(continente.id)}
              style={{ left: `${continente.x}%`, top: `${continente.y}%` }}
              className={`trail-map-node ${ativo ? "is-selected" : ""} ${vencido ? "is-cleared" : ""}`}
              aria-pressed={ativo}
            >
              <span className="trail-map-node-dot" aria-hidden="true">
                {vencido ? <Star size={14} fill="currentColor" /> : <Compass size={14} />}
              </span>
              <span className="trail-map-node-label">{continente.nome}</span>
            </button>
          );
        })}
      </div>

      <div className="trail-world-panel">
        <div className="trail-world-info">
          <span className="trail-level-tag">{selecionado.pais}</span>
          <h3 className="trail-world-title">
            {selecionado.nome} · {selecionado.bioma}
          </h3>
          <p className="trail-world-meta">
            <ShieldAlert size={15} aria-hidden="true" /> {selecionado.fases.length} fases com
            inimigos e tempo regressivo {jaVencido ? "· Continente já vencido!" : ""}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onIniciar(selecionado)}
          className="trail-continue-button"
        >
          <Play size={16} fill="currentColor" aria-hidden="true" />
          {jaVencido ? `Jogar ${selecionado.nome} de novo` : `Vencer ${selecionado.nome}`}
        </button>
      </div>
    </section>
  );
}