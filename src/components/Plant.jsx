import Bloom from './Bloom';
import { DEFAULT_STEM } from '../data/flowers';

const SOIL_Y = 140;
const MAX_STEM = 100;
const ease = '0.9s cubic-bezier(0.3, 1.35, 0.5, 1)';

function Leaf({ x = 60, y, show, color, flip }) {
  const d = 'M0 0 C-14 -2 -24 -12 -24 -22 C-12 -20 -2 -12 0 0Z';
  return (
    <g style={{ transform: `translate(${x}px, ${y}px) scale(${show ? 1 : 0})`, transition: `transform ${ease}` }}>
      <path d={d} fill={color} transform={flip ? 'scale(-1 1)' : undefined} />
    </g>
  );
}

// progress: 0 (semente) → 1 (flor aberta)
export default function Plant({ flower, progress }) {
  const stem = flower.stem ?? DEFAULT_STEM;
  const leaf = '#5fa052';
  const grown = progress > 0;
  const stemH = grown ? 20 + (MAX_STEM - 20) * progress : 0;
  const topY = SOIL_Y - stemH;
  const bloomed = progress >= 1;
  const budding = progress >= 0.5 && !bloomed;

  return (
    <svg className="plant" viewBox="0 0 120 150" role="img" aria-label={`${flower.name} crescendo`}>
      <ellipse cx="60" cy="144" rx="46" ry="8" fill="#6b4a35" />
      <ellipse cx="60" cy="141" rx="30" ry="5" fill="#85603f" />

      {!grown && <ellipse cx="60" cy="139" rx="4.5" ry="3" fill="#3b2a1d" />}

      <rect
        x="58.5"
        y={SOIL_Y - MAX_STEM}
        width="3"
        height={MAX_STEM}
        rx="1.5"
        fill={stem}
        style={{ transformOrigin: `60px ${SOIL_Y}px`, transform: `scaleY(${stemH / MAX_STEM})`, transition: `transform ${ease}` }}
      />

      <Leaf y={SOIL_Y - stemH * 0.3} show={progress >= 0.2} color={leaf} />
      <Leaf y={SOIL_Y - stemH * 0.5} show={progress >= 0.45} color={leaf} flip />
      <Leaf y={SOIL_Y - stemH * 0.7} show={progress >= 0.7} color={leaf} />

      {/* botão */}
      <g
        style={{
          transform: `translate(60px, ${topY}px) scale(${budding ? 0.5 + progress * 0.6 : 0})`,
          transition: `transform ${ease}`,
        }}
      >
        <ellipse cx="0" cy="-8" rx="9" ry="12" fill={flower.color} stroke={flower.color2} strokeWidth="1.5" />
        <path d="M-9 -2 C-6 -8 -2 -4 0 0 C2 -4 6 -8 9 -2 C5 4 -5 4 -9 -2Z" fill={leaf} />
      </g>

      {/* flor aberta */}
      <g
        className={bloomed ? 'bloom-sway' : undefined}
        style={{
          transform: `translate(60px, ${topY}px) scale(${bloomed ? 0.8 : 0})`,
          transition: `transform 1s cubic-bezier(0.3, 1.5, 0.5, 1)`,
        }}
      >
        <Bloom flower={flower} />
      </g>

      {bloomed && (
        <g className="sparkles" fill="#ffe27a">
          <path d="M16 30 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" />
          <path d="M100 52 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5z" />
        </g>
      )}
    </svg>
  );
}
