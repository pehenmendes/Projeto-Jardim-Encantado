import { useMemo } from 'react';
import Bloom from './Bloom';
import { DEFAULT_STEM, FLOWER_BY_ID, PAPER_BY_ID } from '../data/flowers';

const PX = 150;
const PY = 262;

function layout(ids) {
  const n = ids.length;
  const scale = n <= 5 ? 0.72 : n <= 8 ? 0.62 : 0.52;
  // intercala os tipos para as cores se misturarem no leque
  const order = [...ids];
  return order.map((flowerId, i) => {
    const t = n === 1 ? 0.5 : i / (n - 1);
    const theta = ((t - 0.5) * 100 * Math.PI) / 180;
    const R = 112 + (i % 2 === 0 ? 26 : 0) - Math.abs(t - 0.5) * 36;
    return {
      key: i,
      flower: FLOWER_BY_ID[flowerId],
      R,
      scale,
      hx: PX + R * Math.sin(theta),
      hy: PY - R * Math.cos(theta),
    };
  });
}

export default function Bouquet({ flowerIds, paper = 'rosa', className }) {
  const p = PAPER_BY_ID[paper] || PAPER_BY_ID.rosa;
  const items = useMemo(() => layout(flowerIds), [flowerIds]);
  const heads = [...items].sort((a, b) => b.R - a.R); // as mais altas ficam atrás

  const greens = [-62, -38, -14, 14, 38, 62];

  return (
    <svg className={className} viewBox="0 0 300 330" role="img" aria-label="Buquê de flores">
      {/* folhagem */}
      {greens.map((a) => (
        <g key={a} transform={`translate(${PX} ${PY}) rotate(${a})`}>
          <path d="M0 0 C-16 -30 -14 -80 0 -118 C14 -80 16 -30 0 0Z" fill="#5fa052" opacity="0.9" />
          <path d="M0 -6 L0 -104" stroke="#3f7a38" strokeWidth="1.2" opacity="0.7" />
        </g>
      ))}

      {/* hastes */}
      {items.map((it) => (
        <path
          key={`s${it.key}`}
          d={`M${PX} ${PY} Q${(PX + it.hx) / 2} ${(PY + it.hy) / 2 + 8} ${it.hx} ${it.hy}`}
          stroke={it.flower.stem ?? DEFAULT_STEM}
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
      ))}

      {/* flores */}
      {heads.map((it) => (
        <g key={`h${it.key}`} transform={`translate(${it.hx} ${it.hy}) scale(${it.scale})`}>
          <Bloom flower={it.flower} />
        </g>
      ))}

      {/* papel de embrulho */}
      <path d="M62 212 Q150 238 238 212 L174 322 Q150 330 126 322 Z" fill={p.paper} stroke="rgba(0,0,0,.12)" strokeWidth="1.5" />
      <path d="M62 212 Q150 238 238 212 L150 262 Z" fill={p.fold} opacity="0.9" />
      <path d="M150 262 L126 322 M150 262 L174 322" stroke="rgba(0,0,0,.08)" strokeWidth="1.5" />

      {/* laço */}
      <path d="M95 256 Q150 276 205 256 L201 271 Q150 291 99 271Z" fill={p.ribbon} />
      <ellipse cx="128" cy="280" rx="17" ry="9" fill={p.ribbon} transform="rotate(-20 128 280)" />
      <ellipse cx="172" cy="280" rx="17" ry="9" fill={p.ribbon} transform="rotate(20 172 280)" />
      <path d="M150 278 L136 312 L148 306 L152 316 Z" fill={p.ribbon} opacity="0.9" />
      <path d="M150 278 L164 312 L152 306 L148 316 Z" fill={p.ribbon} opacity="0.75" />
      <circle cx="150" cy="279" r="6" fill={p.ribbon} stroke="rgba(0,0,0,.18)" strokeWidth="1" />
    </svg>
  );
}
