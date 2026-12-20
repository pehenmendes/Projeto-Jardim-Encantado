import { useEffect, useRef, useState } from 'react';
import { FLOWER_BY_ID, MAX_PLOTS } from '../data/flowers';
import Plant from './Plant';

const POUR_MS = 900;

function stageLabel(p) {
  if (p === 0) return 'Semente plantada · regue para germinar';
  if (p < 0.34) return 'Brotando…';
  if (p < 0.67) return 'Crescendo…';
  if (p < 1) return 'Botão se formando…';
  return 'Em flor! Pronta para colher';
}

function Plot({ plot, index, onWater, onHarvest, onRemove, onGoCatalog }) {
  const [pouring, setPouring] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  if (!plot) {
    return (
      <div className="card plot empty">
        <div className="plot-num">Canteiro {index + 1}</div>
        <div className="empty-soil">
          <span>🪴</span>
          <p>Canteiro vazio</p>
        </div>
        <button className="btn ghost" onClick={onGoCatalog}>
          Escolher semente
        </button>
      </div>
    );
  }

  const flower = FLOWER_BY_ID[plot.flowerId];
  const needed = flower.waterings;
  const progress = plot.waterings / needed;
  const bloomed = plot.waterings >= needed;

  const water = () => {
    if (pouring || bloomed) return;
    setPouring(true);
    onWater(index);
    timer.current = setTimeout(() => setPouring(false), POUR_MS);
  };

  return (
    <div className={`card plot ${bloomed ? 'bloomed' : ''}`}>
      <div className="plot-top">
        <div className="plot-num">Canteiro {index + 1}</div>
        <button className="icon-btn" onClick={onRemove} title="Arrancar planta" aria-label={`Arrancar ${flower.name}`}>
          ✕
        </button>
      </div>

      <div className="plant-stage">
        <Plant flower={flower} progress={progress} />
        {pouring && (
          <div className="rain" aria-hidden="true">
            <span>💧</span>
            <span>💧</span>
            <span>💧</span>
          </div>
        )}
      </div>

      <h3>{flower.name}</h3>
      <p className="stage">{stageLabel(progress)}</p>

      <div className="drops" aria-label={`${plot.waterings} de ${needed} regas`}>
        {Array.from({ length: needed }, (_, i) => (
          <span key={i} className={i < plot.waterings ? 'drop on' : 'drop'} />
        ))}
      </div>

      {bloomed ? (
        <button className="btn harvest" onClick={() => onHarvest(index)}>
          ✂️ Colher flor
        </button>
      ) : (
        <button className="btn water" onClick={water} disabled={pouring}>
          {pouring ? 'Regando…' : '💧 Regar'}
        </button>
      )}
    </div>
  );
}

export default function Garden({ plots, onWater, onHarvest, onRemove, onGoCatalog }) {
  const planted = plots.filter(Boolean).length;
  return (
    <section>
      <header className="section-head">
        <div>
          <h2>Seu jardim</h2>
          <p>Regue cada planta até florescer e depois colha. Cabem no máximo {MAX_PLOTS} flores ao mesmo tempo.</p>
        </div>
        <div className={`pill ${planted >= MAX_PLOTS ? 'pill-warn' : ''}`}>
          🌱 {planted}/{MAX_PLOTS} plantadas
        </div>
      </header>

      <div className="grid garden">
        {plots.map((plot, i) => (
          <Plot
            key={plot ? plot.uid : `empty-${i}`}
            plot={plot}
            index={i}
            onWater={onWater}
            onHarvest={onHarvest}
            onRemove={() => onRemove(i)}
            onGoCatalog={onGoCatalog}
          />
        ))}
      </div>
    </section>
  );
}
