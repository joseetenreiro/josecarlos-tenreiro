import type { CSSProperties, ReactNode } from "react";

// Visuales de «Sobre mí». Todo es SVG y CSS (sin JavaScript en el navegador);
// con «reducir movimiento» quedan como ilustraciones estáticas.

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const chainIcons: ReactNode[] = [
  // Antena
  <svg key="antenna" viewBox="0 0 24 24" {...stroke}><path d="M12 22V11M12 11 6.5 4M12 11l5.5-7M8.5 7.5h7" /><path d="M18.5 13.5a4 4 0 0 0 0-5M20.8 15.8a7.3 7.3 0 0 0 0-9.6" /></svg>,
  // Señal
  <svg key="wave" viewBox="0 0 24 24" {...stroke}><path d="M2 12c1.7-6 3.3-6 5 0s3.3 6 5 0 3.3-6 5 0 3.3 6 5 0" /></svg>,
  // Procesado: espectro con umbral
  <svg key="processing" viewBox="0 0 24 24" {...stroke}><path d="M3 20h18M6 20v-5M10 20v-9M14 20v-4M18 20V5" /><path d="M3 9h18" strokeDasharray="2 2.5" /></svg>,
  // Machine learning: red
  <svg key="network" viewBox="0 0 24 24" {...stroke}><path d="M5 6l7 6-7 6M12 12l7-6M12 12l7 6" /><circle cx="5" cy="6" r="2" /><circle cx="5" cy="18" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="6" r="2" /><circle cx="19" cy="18" r="2" /></svg>,
  // Decisión
  <svg key="decision" viewBox="0 0 24 24" {...stroke}><circle cx="12" cy="12" r="9" /><path d="m8 12.5 2.8 2.8L16.5 9" /></svg>,
];

type Step = { title: string; text: string };

// «De la antena a la decisión»: cinco pasos con un pulso que los recorre.
export function SignalChain({ steps, label }: { steps: Step[]; label: string }) {
  return (
    <ol className="chain" aria-label={label}>
      {steps.map((step, i) => (
        <li key={step.title} className="chain__step" style={{ "--i": i } as CSSProperties}>
          <span className="chain__icon" aria-hidden="true">{chainIcons[i]}</span>
          <span className="chain__text">
            <strong>{step.title}</strong>
            <span>{step.text}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

// Pseudoaleatorio con semilla fija: el dibujo es siempre el mismo.
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) % 2147483648;
    return s / 2147483648;
  };
}

function Radar() {
  const blips = [
    { top: "28%", left: "60%", delay: "0.55s" },
    { top: "62%", left: "70%", delay: "1.35s" },
    { top: "55%", left: "33%", delay: "2.8s" },
  ];
  return (
    <div className="viz viz--radar">
      <div className="radar">
        <span className="radar__sweep" />
        {blips.map((b) => (
          <i key={b.delay} style={{ top: b.top, left: b.left, animationDelay: b.delay }} />
        ))}
      </div>
    </div>
  );
}

function Constellation() {
  const rand = seeded(7);
  const centers = [[38, 22], [82, 22], [38, 58], [82, 58]];
  const dots = centers.flatMap(([cx, cy], c) =>
    Array.from({ length: 14 }, (_, k) => {
      const r = 7.5 * Math.sqrt(rand());
      const a = 2 * Math.PI * rand();
      return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a), d: ((c * 14 + k) % 9) * 0.25 };
    }),
  );
  return (
    <div className="viz">
      <svg className="constellation" viewBox="0 0 120 80" aria-hidden="true">
        <path className="constellation__axis" d="M60 4v72M8 40h104" />
        {centers.map(([cx, cy]) => <circle key={`${cx}-${cy}`} className="constellation__ideal" cx={cx} cy={cy} r="1.6" />)}
        {dots.map((p, i) => (
          <circle key={i} className="constellation__dot" cx={p.x.toFixed(2)} cy={p.y.toFixed(2)} r="1.7" style={{ animationDelay: `${p.d}s` }} />
        ))}
      </svg>
    </div>
  );
}

function Spectrum() {
  const rand = seeded(21);
  const bars = Array.from({ length: 26 }, (_, i) => ({
    h: 18 + Math.round(rand() * 30),
    d: (rand() * 1.6).toFixed(2),
    target: i === 17,
  }));
  return (
    <div className="viz viz--spectrum">
      <div className="spectrum">
        {bars.map((b, i) => (
          <span
            key={i}
            className={b.target ? "is-target" : undefined}
            style={{ height: b.target ? "82%" : `${b.h}%`, animationDelay: `${b.d}s` }}
          />
        ))}
        <i className="spectrum__threshold" />
      </div>
    </div>
  );
}

function Network() {
  const layers = [[20, 60], [14, 40, 66], [27, 53]].map((ys, l) => ys.map((y) => ({ x: 22 + l * 38, y, l })));
  const edges = layers.slice(0, -1).flatMap((layer, l) => layer.flatMap((a) => layers[l + 1].map((b) => ({ a, b }))));
  return (
    <div className="viz">
      <svg className="network" viewBox="0 0 120 80" aria-hidden="true">
        {edges.map(({ a, b }, i) => (
          <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} style={{ animationDelay: `${a.l * 0.6}s` }} />
        ))}
        {layers.flat().map((n) => (
          <circle key={`${n.x}-${n.y}`} cx={n.x} cy={n.y} r="5" style={{ animationDelay: `${n.l * 0.6}s` }} />
        ))}
      </svg>
    </div>
  );
}

const visuals: Record<string, () => ReactNode> = {
  radar: Radar,
  constellation: Constellation,
  spectrum: Spectrum,
  network: Network,
};

export function InterestViz({ kind }: { kind: string }) {
  const Visual = visuals[kind];
  return Visual ? <Visual /> : null;
}
