import { useMemo, useState } from 'react';
import { FLOWER_BY_ID, MAX_BOUQUET, MIN_BOUQUET, PAPERS } from '../data/flowers';
import { FlowerIcon } from './Bloom';
import Bouquet from './Bouquet';

function summarize(ids) {
  const count = {};
  ids.forEach((id) => (count[id] = (count[id] || 0) + 1));
  return Object.entries(count)
    .map(([id, n]) => `${n}× ${FLOWER_BY_ID[id].name}`)
    .join(', ');
}

export default function BouquetTab({ basket, bouquets, onMake, onUndo, onGoGarden }) {
  const [selected, setSelected] = useState([]); // uids, na ordem da seleção
  const [name, setName] = useState('');
  const [paper, setPaper] = useState('rosa');

  const basketIds = useMemo(() => new Set(basket.map((i) => i.uid)), [basket]);
  const sel = selected.filter((uid) => basketIds.has(uid));
  const byUid = useMemo(() => Object.fromEntries(basket.map((i) => [i.uid, i])), [basket]);
  const previewIds = useMemo(() => sel.map((uid) => byUid[uid].flowerId), [sel, byUid]);

  const toggle = (uid) =>
    setSelected((cur) => {
      const clean = cur.filter((u) => basketIds.has(u));
      if (clean.includes(uid)) return clean.filter((u) => u !== uid);
      if (clean.length >= MAX_BOUQUET) return clean;
      return [...clean, uid];
    });

  const selectAll = () => setSelected(basket.slice(0, MAX_BOUQUET).map((i) => i.uid));
  const clear = () => setSelected([]);

  const canMake = sel.length >= MIN_BOUQUET;
  const make = () => {
    if (!canMake) return;
    onMake(sel, name.trim() || `Buquê ${bouquets.length + 1}`, paper);
    setSelected([]);
    setName('');
  };

  return (
    <section>
      <header className="section-head">
        <div>
          <h2>Monte seu buquê</h2>
          <p>
            Escolha de {MIN_BOUQUET} a {MAX_BOUQUET} flores colhidas, um papel de embrulho e dê um nome ao presente.
          </p>
        </div>
        <div className="pill">🧺 {basket.length} colhidas</div>
      </header>

      <div className="builder">
        <div className="card basket">
          <div className="basket-head">
            <h3>Flores colhidas</h3>
            {basket.length > 0 && (
              <div className="row">
                <button className="link" onClick={selectAll}>
                  Selecionar
                </button>
                <button className="link" onClick={clear}>
                  Limpar
                </button>
              </div>
            )}
          </div>

          {basket.length === 0 ? (
            <div className="empty-state">
              <span>🧺</span>
              <p>Sua cesta está vazia. Plante, regue e colha flores para montar um buquê.</p>
              <button className="btn ghost" onClick={onGoGarden}>
                Ir ao jardim
              </button>
            </div>
          ) : (
            <div className="tiles">
              {basket.map((item) => {
                const f = FLOWER_BY_ID[item.flowerId];
                const on = sel.includes(item.uid);
                const disabled = !on && sel.length >= MAX_BOUQUET;
                return (
                  <button
                    key={item.uid}
                    className={`tile ${on ? 'on' : ''}`}
                    onClick={() => toggle(item.uid)}
                    disabled={disabled}
                    aria-pressed={on}
                    title={f.name}
                  >
                    <FlowerIcon flower={f} />
                    <span>{f.name}</span>
                    {on && <i className="check">✓</i>}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="card preview">
          <h3>Pré-visualização</h3>
          <div className="preview-art">
            {sel.length > 0 ? (
              <Bouquet flowerIds={previewIds} paper={paper} />
            ) : (
              <div className="empty-state">
                <span>💐</span>
                <p>Selecione flores para ver o buquê tomar forma.</p>
              </div>
            )}
          </div>

          <div className="papers" role="radiogroup" aria-label="Papel de embrulho">
            {PAPERS.map((p) => (
              <button
                key={p.id}
                role="radio"
                aria-checked={paper === p.id}
                className={`paper ${paper === p.id ? 'on' : ''}`}
                onClick={() => setPaper(p.id)}
                title={p.name}
              >
                <i style={{ background: p.paper, borderColor: p.ribbon }} />
                {p.name}
              </button>
            ))}
          </div>

          <input
            className="input"
            placeholder={`Buquê ${bouquets.length + 1}`}
            value={name}
            maxLength={32}
            onChange={(e) => setName(e.target.value)}
            aria-label="Nome do buquê"
          />
          <div className="count">
            {sel.length}/{MAX_BOUQUET} flores {sel.length > 0 && `· ${summarize(previewIds)}`}
          </div>
          <button className="btn primary" disabled={!canMake} onClick={make}>
            {canMake ? '💐 Montar buquê' : `Escolha pelo menos ${MIN_BOUQUET} flores`}
          </button>
        </div>
      </div>

      <h2 className="sub">Meus buquês</h2>
      {bouquets.length === 0 ? (
        <p className="muted">Nenhum buquê montado ainda.</p>
      ) : (
        <div className="grid bouquets">
          {bouquets.map((b) => (
            <article key={b.uid} className="card bouquet-card">
              <Bouquet flowerIds={b.flowers} paper={b.paper} />
              <h3>{b.name}</h3>
              <p className="desc">{summarize(b.flowers)}</p>
              <button className="btn ghost small" onClick={() => onUndo(b.uid)}>
                Desmanchar e devolver à cesta
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
