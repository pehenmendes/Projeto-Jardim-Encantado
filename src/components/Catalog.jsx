import { FLOWERS, MAX_PLOTS } from '../data/flowers';
import { FlowerIcon } from './Bloom';

export default function Catalog({ planted, onPlant, onGoGarden }) {
  const full = planted >= MAX_PLOTS;

  return (
    <section>
      <header className="section-head">
        <div>
          <h2>Catálogo de sementes</h2>
          <p>Escolha uma semente e plante no seu jardim. Depois é só regar até a flor desabrochar.</p>
        </div>
        <div className={`pill ${full ? 'pill-warn' : ''}`}>
          🌱 Jardim: {planted}/{MAX_PLOTS} {full && '· cheio'}
        </div>
      </header>

      {full && (
        <div className="notice">
          Seu jardim está cheio! Colha ou remova uma flor para liberar espaço.{' '}
          <button className="link" onClick={onGoGarden}>
            Ir ao jardim →
          </button>
        </div>
      )}

      <div className="grid catalog">
        {FLOWERS.map((f) => (
          <article key={f.id} className="card seed-card">
            <div className="seed-art" style={{ '--tint': f.color2 }}>
              <FlowerIcon flower={f} />
              {f.family === 'Lírio' && <span className="badge">Lírio</span>}
            </div>
            <h3>{f.name}</h3>
            <p className="latin">{f.latin}</p>
            <p className="desc">{f.desc}</p>
            <div className="meta">
              <span title="Regas necessárias">💧 {f.waterings} regas</span>
            </div>
            <button className="btn primary" disabled={full} onClick={() => onPlant(f.id)}>
              {full ? 'Jardim cheio' : 'Plantar semente'}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
