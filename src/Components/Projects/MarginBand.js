import React, { useState } from "react";
import { motion } from "framer-motion";

// Task 1 (MC-EAS): the margin word in the report sets the width of the
// low-confidence band around the report-shaped target (Eq. 2 of the report):
//   w(v) = 0.2 + 0.8 * min(d(v) / b, 1),   b = max(gamma * r_eq, s_max)
const MARGINS = [
  { key: "clear", label: "Clear", gamma: 0.1 },
  { key: "indistinct", label: "Indistinct", gamma: 0.25 },
  { key: "infiltrative", label: "Infiltrative", gamma: 0.5 },
];

const R_EQ = 44; // equivalent-sphere radius in the drawing (px)
const ELLIPSE = { rx: 58, ry: (R_EQ * R_EQ) / 58 }; // same area as the sphere
const RINGS = 9;

const MarginBand = () => {
  const [shape, setShape] = useState("ellipsoid");
  const [margin, setMargin] = useState(MARGINS[1]);

  const rx = shape === "ellipsoid" ? ELLIPSE.rx : R_EQ;
  const ry = shape === "ellipsoid" ? ELLIPSE.ry : R_EQ;
  const b = Math.max(margin.gamma * R_EQ, 2.5);
  const spring = { type: "spring", stiffness: 120, damping: 18 };

  // Concentric rings either side of the boundary; low confidence = bright glow.
  const rings = [];
  for (let i = RINGS; i >= 0; i -= 1) {
    const d = (i / RINGS) * b;
    const w = 0.2 + 0.8 * Math.min(d / b, 1);
    const glow = (1 - w) / 0.8; // 1 at the boundary, 0 at distance b
    [-1, 1].forEach((side) => {
      if (i === 0 && side === -1) return;
      rings.push({ id: `${i}-${side}`, dx: side * d, opacity: 0.55 * glow + 0.04 });
    });
  }

  // Confidence curve for the mini chart (distance 0..24 px from boundary).
  const curve = Array.from({ length: 25 }, (_, x) => {
    const w = 0.2 + 0.8 * Math.min(x / b, 1);
    return `${x === 0 ? "M" : "L"}${10 + x * 5} ${70 - w * 56}`;
  }).join(" ");

  return (
    <div className="margin-band">
      <div className="mb-visual">
        <svg viewBox="0 0 240 200" role="img"
          aria-label={`${shape === "ellipsoid" ? "Ellipsoidal" : "Spherical"} pseudo-target with a ${margin.label.toLowerCase()} margin band`}>
          <rect width="240" height="200" rx="14" fill="#0b0e15" />
          <g opacity="0.25" stroke="#a7ceff" strokeWidth="0.4">
            {Array.from({ length: 12 }, (_, i) => <line key={`v${i}`} x1={i * 20} y1="0" x2={i * 20} y2="200" />)}
            {Array.from({ length: 10 }, (_, i) => <line key={`h${i}`} x1="0" y1={i * 20} x2="240" y2={i * 20} />)}
          </g>
          <ellipse cx="120" cy="100" rx="60" ry="36" fill="none" stroke="#3ddc97" strokeWidth="1.5" strokeDasharray="4 3" transform="rotate(-4 120 100)" />
          {rings.map((r) => (
            <motion.ellipse key={r.id} cx="120" cy="100" fill="none" stroke="#ffb547"
              strokeWidth={b / RINGS + 0.6}
              initial={false}
              animate={{ rx: Math.max(rx + r.dx, 1), ry: Math.max(ry + r.dx, 1), opacity: r.opacity }}
              transition={spring} />
          ))}
          <motion.ellipse cx="120" cy="100" fill="rgba(167, 206, 255, 0.10)" stroke="#a7ceff" strokeWidth="1.6"
            initial={false} animate={{ rx, ry }} transition={spring} />
          <text x="14" y="22" className="mb-svg-label">report-shaped target + edge band</text>
          <text x="14" y="188" className="mb-svg-label mb-svg-green">- - expert outline</text>
        </svg>
      </div>

      <div className="mb-controls">
        <div className="mb-group">
          <span className="mb-group-label">Target shape</span>
          <div className="mb-toggle" role="group" aria-label="Target shape">
            <button type="button" className={shape === "sphere" ? "is-active" : ""} onClick={() => setShape("sphere")}>R-Super sphere</button>
            <button type="button" className={shape === "ellipsoid" ? "is-active" : ""} onClick={() => setShape("ellipsoid")}>Ellipsoid from diameters</button>
          </div>
        </div>
        <div className="mb-group">
          <span className="mb-group-label">Margin word in the report</span>
          <div className="mb-toggle" role="group" aria-label="Report margin">
            {MARGINS.map((m) => (
              <button key={m.key} type="button" className={margin.key === m.key ? "is-active" : ""} onClick={() => setMargin(m)}>
                {m.label} <em>γ {m.gamma.toFixed(2)}</em>
              </button>
            ))}
          </div>
        </div>
        <div className="mb-chart">
          <svg viewBox="0 0 140 80" aria-hidden="true">
            <line x1="10" y1="70" x2="132" y2="70" stroke="#3a4352" />
            <line x1="10" y1="10" x2="10" y2="70" stroke="#3a4352" />
            <motion.path initial={false} animate={{ d: curve }} transition={{ duration: 0.5 }} fill="none" stroke="#ffb547" strokeWidth="2" />
            <text x="12" y="9" className="mb-chart-text">confidence w</text>
            <text x="86" y="79" className="mb-chart-text">distance →</text>
          </svg>
          <code>w = 0.2 + 0.8·min(d/b, 1)<br />b = max(γ·r<sub>eq</sub>, s<sub>max</sub>)</code>
        </div>
      </div>
    </div>
  );
};

export default MarginBand;
