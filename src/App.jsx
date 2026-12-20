import { useCallback, useEffect, useState } from 'react';
import useGarden from './hooks/useGarden';
import { FLOWER_BY_ID, MAX_PLOTS } from './data/flowers';
import Catalog from './components/Catalog';
import Garden from './components/Garden';
import BouquetTab from './components/BouquetTab';

const TABS = [
  { id: 'catalog', label: 'Catálogo', icon: '🌱' },
  { id: 'garden', label: 'Jardim', icon: '🪴' },
  { id: 'bouquet', label: 'Buquês', icon: '💐' },
];

export default function App() {
  const [state, dispatch] = useGarden();
  const [tab, setTab] = useState('catalog');
  const [toast, setToast] = useState(null);

  const say = useCallback((msg, kind = 'ok') => setToast({ msg, kind, id: Date.now() }), []);
  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  const planted = state.plots.filter(Boolean).length;

  const plant = (flowerId) => {
    if (planted >= MAX_PLOTS) {
      say(`O jardim está cheio (${MAX_PLOTS}/${MAX_PLOTS}). Colha ou remova uma flor primeiro.`, 'warn');
      return;
    }
    dispatch({ type: 'PLANT', flowerId });
    say(`${FLOWER_BY_ID[flowerId].name} plantada! Agora é só regar no Jardim.`);
  };

  const water = (index) => {
    const plot = state.plots[index];
    dispatch({ type: 'WATER', index });
    if (plot && plot.waterings + 1 >= FLOWER_BY_ID[plot.flowerId].waterings) {
      say(`${FLOWER_BY_ID[plot.flowerId].name} desabrochou! 🌸`);
    }
  };

  const harvest = (index) => {
    const plot = state.plots[index];
    dispatch({ type: 'HARVEST', index });
    if (plot) say(`${FLOWER_BY_ID[plot.flowerId].name} colhida e guardada na cesta.`);
  };

  const remove = (index) => {
    const plot = state.plots[index];
    if (plot && window.confirm(`Arrancar ${FLOWER_BY_ID[plot.flowerId].name}? A planta será perdida.`)) {
      dispatch({ type: 'REMOVE', index });
    }
  };

  const makeBouquet = (itemIds, name, paper) => {
    dispatch({ type: 'MAKE_BOUQUET', itemIds, name, paper });
    say(`"${name}" montado! 💐`);
  };

  const reset = () => {
    if (window.confirm('Recomeçar do zero? Plantas, cesta e buquês serão apagados.')) {
      dispatch({ type: 'RESET' });
      setTab('catalog');
    }
  };

  const badge = { garden: `${planted}/${MAX_PLOTS}`, bouquet: state.basket.length || null };

  return (
    <div className="app">
      <header className="top">
        <div className="brand">
          <span className="logo">🌷</span>
          <div>
            <h1>Jardim Encantado</h1>
            <p>Plante, regue, colha e monte buquês</p>
          </div>
        </div>
        <nav className="tabs" aria-label="Seções">
          {TABS.map((t) => (
            <button key={t.id} className={`tab ${tab === t.id ? 'on' : ''}`} onClick={() => setTab(t.id)} aria-current={tab === t.id ? 'page' : undefined}>
              <span>{t.icon}</span> {t.label}
              {badge[t.id] ? <b className="count-badge">{badge[t.id]}</b> : null}
            </button>
          ))}
        </nav>
      </header>

      <main>
        {tab === 'catalog' && <Catalog planted={planted} onPlant={plant} onGoGarden={() => setTab('garden')} />}
        {tab === 'garden' && (
          <Garden plots={state.plots} onWater={water} onHarvest={harvest} onRemove={remove} onGoCatalog={() => setTab('catalog')} />
        )}
        {tab === 'bouquet' && (
          <BouquetTab
            basket={state.basket}
            bouquets={state.bouquets}
            onMake={makeBouquet}
            onUndo={(uid) => dispatch({ type: 'UNDO_BOUQUET', uid })}
            onGoGarden={() => setTab('garden')}
          />
        )}
      </main>

      <footer className="foot">
        <span>🌼 {state.harvestedTotal} flores colhidas no total · {state.bouquets.length} buquês</span>
        <button className="link" onClick={reset}>
          Recomeçar
        </button>
      </footer>

      {toast && (
        <div key={toast.id} className={`toast ${toast.kind}`} role="status">
          {toast.msg}
          {tab === 'catalog' && toast.kind === 'ok' && toast.msg.includes('plantada') && (
            <button className="link" onClick={() => setTab('garden')}>
              Ver jardim
            </button>
          )}
        </div>
      )}
    </div>
  );
}
