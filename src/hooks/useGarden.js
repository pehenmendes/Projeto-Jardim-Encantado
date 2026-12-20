import { useEffect, useReducer } from 'react';
import { FLOWER_BY_ID, MAX_PLOTS, MIN_BOUQUET, MAX_BOUQUET } from '../data/flowers';

const STORAGE_KEY = 'jardim-de-flores:v1';

export const initialState = {
  plots: Array(MAX_PLOTS).fill(null), // cada canteiro: null ou { uid, flowerId, waterings }
  basket: [], // flores colhidas: { uid, flowerId }
  bouquets: [], // { uid, name, paper, flowers: [flowerId], createdAt }
  nextId: 1,
  harvestedTotal: 0,
};

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState;
    const saved = JSON.parse(raw);
    if (!Array.isArray(saved.plots) || saved.plots.length !== MAX_PLOTS) return initialState;
    const plots = saved.plots.map((p) =>
      p && FLOWER_BY_ID[p.flowerId]
        ? { ...p, waterings: Math.min(p.waterings || 0, FLOWER_BY_ID[p.flowerId].waterings) }
        : null
    );
    const basket = (saved.basket || []).filter((i) => FLOWER_BY_ID[i.flowerId]);
    const bouquets = (saved.bouquets || []).filter((b) => Array.isArray(b.flowers));
    return { ...initialState, ...saved, plots, basket, bouquets };
  } catch {
    return initialState;
  }
}

export function reducer(state, action) {
  switch (action.type) {
    case 'PLANT': {
      const index = state.plots.findIndex((p) => p === null);
      if (index === -1 || !FLOWER_BY_ID[action.flowerId]) return state; // jardim cheio (máx. 5)
      const plots = [...state.plots];
      plots[index] = { uid: state.nextId, flowerId: action.flowerId, waterings: 0 };
      return { ...state, plots, nextId: state.nextId + 1 };
    }
    case 'WATER': {
      const plot = state.plots[action.index];
      if (!plot) return state;
      if (plot.waterings >= FLOWER_BY_ID[plot.flowerId].waterings) return state;
      const plots = [...state.plots];
      plots[action.index] = { ...plot, waterings: plot.waterings + 1 };
      return { ...state, plots };
    }
    case 'HARVEST': {
      const plot = state.plots[action.index];
      if (!plot) return state;
      if (plot.waterings < FLOWER_BY_ID[plot.flowerId].waterings) return state; // ainda não floresceu
      const plots = [...state.plots];
      plots[action.index] = null;
      return {
        ...state,
        plots,
        basket: [...state.basket, { uid: state.nextId, flowerId: plot.flowerId }],
        nextId: state.nextId + 1,
        harvestedTotal: state.harvestedTotal + 1,
      };
    }
    case 'REMOVE': {
      if (!state.plots[action.index]) return state;
      const plots = [...state.plots];
      plots[action.index] = null;
      return { ...state, plots };
    }
    case 'MAKE_BOUQUET': {
      const ids = new Set(action.itemIds);
      const items = state.basket.filter((i) => ids.has(i.uid));
      if (items.length < MIN_BOUQUET || items.length > MAX_BOUQUET) return state;
      return {
        ...state,
        basket: state.basket.filter((i) => !ids.has(i.uid)),
        bouquets: [
          {
            uid: state.nextId,
            name: action.name,
            paper: action.paper,
            flowers: items.map((i) => i.flowerId),
            createdAt: Date.now(),
          },
          ...state.bouquets,
        ],
        nextId: state.nextId + 1,
      };
    }
    case 'UNDO_BOUQUET': {
      const b = state.bouquets.find((x) => x.uid === action.uid);
      if (!b) return state;
      const back = b.flowers.map((flowerId, i) => ({ uid: state.nextId + i, flowerId }));
      return {
        ...state,
        bouquets: state.bouquets.filter((x) => x.uid !== action.uid),
        basket: [...state.basket, ...back],
        nextId: state.nextId + back.length,
      };
    }
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

export default function useGarden() {
  const [state, dispatch] = useReducer(reducer, undefined, load);
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* armazenamento indisponível: segue só em memória */
    }
  }, [state]);
  return [state, dispatch];
}
