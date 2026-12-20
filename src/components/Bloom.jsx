// Desenha a "cabeça" da flor num sistema de coordenadas de -50 a 50 (centro em 0,0).

const rot = (n, off = 0) => Array.from({ length: n }, (_, i) => (360 / n) * i + off);

function Radial({ f }) {
  const cy = -(f.len / 2 + (f.gap ?? 0));
  return (
    <g>
      {f.layers === 2 &&
        rot(f.petals, 180 / f.petals).map((a) => (
          <ellipse key={`b${a}`} cx="0" cy={cy} rx={f.w} ry={f.len / 2} fill={f.color2} transform={`rotate(${a})`} />
        ))}
      {rot(f.petals).map((a) => (
        <ellipse
          key={a}
          cx="0"
          cy={cy}
          rx={f.w}
          ry={f.len / 2}
          fill={f.color}
          stroke={f.color2}
          strokeWidth="0.8"
          transform={`rotate(${a})`}
        />
      ))}
      <circle r={f.centerR} fill={f.center} />
      {f.dots &&
        rot(8).map((a) => (
          <circle
            key={`d${a}`}
            cx="0"
            cy={-f.centerR * 0.6}
            r={Math.max(1, f.centerR * 0.09)}
            fill={f.dots}
            opacity="0.8"
            transform={`rotate(${a})`}
          />
        ))}
    </g>
  );
}

function Lily({ f }) {
  const L = 46;
  const W = 12;
  const petal = `M0 0 C${W} ${-L * 0.3} ${W * 1.1} ${-L * 0.75} 0 ${-L} C${-W * 1.1} ${-L * 0.75} ${-W} ${-L * 0.3} 0 0Z`;
  const spots = [[-4, -14], [4, -19], [-3, -26], [4, -31], [-1, -37]];
  const draw = (a, fill) => (
    <g key={`${fill}${a}`} transform={`rotate(${a})`}>
      <path d={petal} fill={fill} stroke={f.color2} strokeWidth="0.8" />
      <path d={`M0 -3 L0 ${-L * 0.75}`} stroke={f.color2} strokeWidth="0.8" opacity="0.7" fill="none" />
      {f.spots && spots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.3" fill={f.spots} />)}
    </g>
  );
  return (
    <g>
      {[0, 120, 240].map((a) => draw(a, f.color2))}
      {[60, 180, 300].map((a) => draw(a, f.color))}
      {rot(6, 15).map((a) => (
        <g key={`s${a}`} transform={`rotate(${a})`}>
          <line x1="0" y1="0" x2="0" y2="-19" stroke="#9aa05a" strokeWidth="1" />
          <ellipse cx="0" cy="-21" rx="2" ry="4" fill={f.center} />
        </g>
      ))}
      <circle r="2.5" fill="#b6c06a" />
    </g>
  );
}

function Tulip({ f }) {
  return (
    <g>
      <path d="M0 24 C-28 18 -30 -10 -21 -40 C-9 -32 -2 -15 0 24Z" fill={f.color2} />
      <path d="M0 24 C28 18 30 -10 21 -40 C9 -32 2 -15 0 24Z" fill={f.color2} />
      <path d="M0 26 C-18 10 -16 -24 0 -44 C16 -24 18 10 0 26Z" fill={f.color} stroke={f.color2} strokeWidth="0.8" />
      <path d="M0 22 C-4 0 -3 -20 0 -38" stroke={f.color2} strokeWidth="1" fill="none" opacity="0.6" />
    </g>
  );
}

function Rose({ f }) {
  return (
    <g>
      {rot(7).map((a) => (
        <circle key={a} cx="0" cy="-23" r="13" fill={f.color2} transform={`rotate(${a})`} />
      ))}
      <circle r="28" fill={f.color} stroke={f.color2} strokeWidth="1" />
      {rot(5, 20).map((a) => (
        <circle key={`m${a}`} cx="0" cy="-12" r="10" fill={f.color} stroke={f.color2} strokeWidth="1" transform={`rotate(${a})`} />
      ))}
      <circle r="12" fill={f.color2} opacity="0.55" />
      <path
        d="M0 0 m-5 0 a5 5 0 1 1 5 5 a9 9 0 1 1 -9 -9 a14 14 0 1 1 14 14"
        fill="none"
        stroke={f.color2}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </g>
  );
}

function Spike({ f }) {
  const rows = 7;
  const items = [];
  for (let i = 0; i < rows; i++) {
    const y = -40 + i * 8;
    const s = 0.75 + i * 0.05;
    const fill = i % 2 ? f.color : f.color2;
    items.push(
      <ellipse key={`l${i}`} cx="-5" cy={y} rx={4 * s} ry={6.5 * s} fill={fill} transform={`rotate(-25 -5 ${y})`} />,
      <ellipse key={`r${i}`} cx="5" cy={y + 3} rx={4 * s} ry={6.5 * s} fill={i % 2 ? f.color2 : f.color} transform={`rotate(25 5 ${y + 3})`} />
    );
  }
  return (
    <g>
      <ellipse cx="0" cy="-46" rx="3.5" ry="6" fill={f.color} />
      {items}
    </g>
  );
}

function Orchid({ f }) {
  return (
    <g>
      <ellipse cx="0" cy="-26" rx="8" ry="19" fill={f.color2} />
      <ellipse cx="-12" cy="18" rx="7" ry="18" fill={f.color2} transform="rotate(25 -12 18)" />
      <ellipse cx="12" cy="18" rx="7" ry="18" fill={f.color2} transform="rotate(-25 12 18)" />
      <ellipse cx="-18" cy="-6" rx="21" ry="15" fill={f.color} stroke={f.color2} strokeWidth="1" transform="rotate(-18 -18 -6)" />
      <ellipse cx="18" cy="-6" rx="21" ry="15" fill={f.color} stroke={f.color2} strokeWidth="1" transform="rotate(18 18 -6)" />
      <ellipse cx="0" cy="8" rx="8" ry="10" fill="#c2398f" />
      <circle cx="0" cy="-3" r="3.2" fill="#ffd23f" />
    </g>
  );
}

export default function Bloom({ flower }) {
  switch (flower.kind) {
    case 'lily':
      return <Lily f={flower} />;
    case 'tulip':
      return <Tulip f={flower} />;
    case 'rose':
      return <Rose f={flower} />;
    case 'spike':
      return <Spike f={flower} />;
    case 'orchid':
      return <Orchid f={flower} />;
    default:
      return <Radial f={flower} />;
  }
}

export function FlowerIcon({ flower, className, title }) {
  return (
    <svg className={className} viewBox="-52 -52 104 104" role="img" aria-label={title || flower.name}>
      <Bloom flower={flower} />
    </svg>
  );
}
