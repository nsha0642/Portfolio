import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { EXPERT_PATH, MODEL_PATHS } from "./tumorShapes";
import useCountUp from "./useCountUp";
import { prefersReducedMotion } from "../../utils/animations";

// Full-volume scores for two random CancerVerse validation scans,
// taken from Figure 14 of the CS24-2 final report.
const SCANS = {
  A: {
    id: "CV_00013780",
    note: "Tumour found by all three models",
    stages: {
      pants: { dice: 0.48, nsd: 0.45, fp: 0.9 },
      rsuper: { dice: 0.71, nsd: 0.73, fp: 1.7 },
      cv557: { dice: 0.73, nsd: 0.73, fp: 2.2 },
    },
  },
  B: {
    id: "CV_00017248",
    note: "A harder scan: more expert outlines helped most",
    stages: {
      pants: { dice: 0.27, nsd: 0.24, fp: 0.4 },
      rsuper: { dice: 0.3, nsd: 0.31, fp: 1.1 },
      cv557: { dice: 0.49, nsd: 0.48, fp: 2.0 },
    },
  },
};

const STAGES = [
  { key: "pants", label: "PanTS-only MedFormer", short: "Baseline" },
  { key: "rsuper", label: "Released R-Super", short: "R-Super" },
  { key: "cv557", label: "R-Super + 557 CancerVerse outlines", short: "+557 outlines" },
];

const Metric = ({ label, value, digits = 2, suffix = "", hint }) => {
  const animated = useCountUp(value);
  return (
    <div className="to-metric">
      <span className="to-metric-label">{label}</span>
      <strong>{animated.toFixed(digits)}{suffix}</strong>
      {hint && <span className="to-metric-hint">{hint}</span>}
    </div>
  );
};

const TumorOverlap = () => {
  const wrapRef = useRef(null);
  const inView = useInView(wrapRef, { amount: 0.4 });
  const [scan, setScan] = useState("A");
  const [stage, setStage] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || !inView || prefersReducedMotion()) return undefined;
    const id = setInterval(() => setStage((s) => (s + 1) % STAGES.length), 3200);
    return () => clearInterval(id);
  }, [auto, inView]);

  const current = STAGES[stage];
  const scores = SCANS[scan].stages[current.key];
  const modelPath = MODEL_PATHS[scan][current.key];
  const morph = { duration: 1.1, ease: [0.65, 0, 0.35, 1] };

  return (
    <div className="tumor-overlap" ref={wrapRef}>
      <div className="to-header">
        <span className="to-live"><i />Live comparison</span>
        <div className="to-scan-toggle" role="group" aria-label="Choose a validation scan">
          {Object.entries(SCANS).map(([key, s]) => (
            <button key={key} type="button" className={scan === key ? "is-active" : ""} onClick={() => setScan(key)}>
              {s.id}
            </button>
          ))}
        </div>
      </div>

      <div className="to-stage">
        <svg viewBox="0 0 240 240" className="to-svg" role="img"
          aria-label={`Model outline versus expert outline on ${SCANS[scan].id}. ${current.label}: Dice ${scores.dice}.`}>
          <defs>
            <filter id="ctGrain" x="0" y="0" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" />
              <feColorMatrix type="saturate" values="0" />
              <feComponentTransfer><feFuncA type="linear" slope="0.18" /></feComponentTransfer>
            </filter>
            <radialGradient id="ctTissue" cx="50%" cy="48%" r="62%">
              <stop offset="0%" stopColor="#5b6170" />
              <stop offset="55%" stopColor="#30343e" />
              <stop offset="100%" stopColor="#101218" />
            </radialGradient>
            <radialGradient id="ctLesion" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#3a3f4a" />
              <stop offset="100%" stopColor="#4c525e" />
            </radialGradient>
            <clipPath id="expertClip"><path d={EXPERT_PATH} /></clipPath>
            <linearGradient id="scanBeam" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#a7ceff" stopOpacity="0" />
              <stop offset="100%" stopColor="#a7ceff" stopOpacity="0.35" />
            </linearGradient>
          </defs>

          {/* Stylised soft-tissue crop (illustrative, not a patient image) */}
          <rect width="240" height="240" fill="url(#ctTissue)" />
          <path d="M18 168 C40 132 78 118 104 128 C126 136 150 150 190 140 C214 134 230 150 236 170 L236 198 C200 190 170 196 130 186 C92 176 52 190 18 200 Z" fill="#6b7180" opacity="0.55" />
          <ellipse cx="196" cy="62" rx="20" ry="18" fill="#9aa1ad" opacity="0.6" />
          <ellipse cx="40" cy="70" rx="14" ry="13" fill="#8c93a0" opacity="0.5" />
          <circle cx="170" cy="200" r="9" fill="#b5bbc6" opacity="0.55" />
          <path d={EXPERT_PATH} fill="url(#ctLesion)" />
          <rect width="240" height="240" filter="url(#ctGrain)" />

          {/* Model prediction */}
          <motion.path initial={false} animate={{ d: modelPath }} transition={morph}
            fill="rgba(255, 64, 129, 0.28)" stroke="#ff4081" strokeWidth="1.6" strokeDasharray="5 3" />
          {/* Overlap = prediction ∩ expert */}
          <g clipPath="url(#expertClip)">
            <motion.path initial={false} animate={{ d: modelPath }} transition={morph} fill="rgba(255, 196, 82, 0.75)" />
          </g>
          {/* Expert outline */}
          <path d={EXPERT_PATH} fill="none" stroke="#3ddc97" strokeWidth="2.2" />

          <g className="to-beam"><rect x="0" y="-60" width="240" height="60" fill="url(#scanBeam)" /></g>
        </svg>

        <ul className="to-legend" aria-hidden="true">
          <li><i className="sw sw-expert" />Expert outline</li>
          <li><i className="sw sw-model" />Model prediction</li>
          <li><i className="sw sw-overlap" />Overlap</li>
        </ul>
      </div>

      <div className="to-steps" role="tablist" aria-label="Training regime">
        {STAGES.map((s, i) => (
          <button key={s.key} type="button" role="tab" aria-selected={i === stage}
            className={i === stage ? "is-active" : ""}
            onClick={() => { setStage(i); setAuto(false); }}>
            <span className="to-step-index">0{i + 1}</span>
            <span className="to-step-label">{s.label}</span>
            {i === stage && auto && <motion.span key={`${scan}-${stage}`} className="to-step-progress"
              initial={{ scaleX: 0 }} animate={{ scaleX: inView ? 1 : 0 }} transition={{ duration: 3.2, ease: "linear" }} />}
          </button>
        ))}
      </div>

      <div className="to-metrics">
        <Metric label="Dice overlap" value={scores.dice} hint="volume agreement" />
        <Metric label="Surface Dice" value={scores.nsd} hint="boundary within 2 mm" />
        <Metric label="False positive" value={scores.fp} digits={1} suffix=" mL" hint="outside expert" />
      </div>
      <div className="to-bar" aria-hidden="true">
        <motion.span initial={false} animate={{ width: `${scores.dice * 100}%` }} transition={morph} />
      </div>
      <p className="to-caption">
        {SCANS[scan].note}. Scores are full-volume results from the final report; the slice is a stylised
        illustration drawn so its overlap matches each Dice.
      </p>
    </div>
  );
};

export default TumorOverlap;
