import React, { useEffect, useReducer, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { EnvelopeIcon, PlayIcon, ArrowPathIcon } from "@heroicons/react/24/outline";

// Mirrors the AshVault firmware state machine (final Config.h thresholds).
const FIRE_C = 35;
const COLLECTION_MAX_C = 30;
const WINDOW_S = 20; // doors stay open 20 s; the simulation runs at 4x speed
const TICK_MS = 250;

const LABELS = {
  WAITING_FOR_HEAT: "Waiting for heat",
  COLLECTING: "Intake open",
  CLOSING: "Closing doors",
  STORED: "Seeds stored, cooling",
  READY_FOR_COLLECTION: "Ready for collection",
  AWAITING_EMPTY: "Collected, re-arming",
};

const SEED_SLOTS = Array.from({ length: 9 }, (_, i) => ({
  id: i,
  x: 92 + ((i * 37) % 76),
  delay: i * 0.22,
  rot: (i * 47) % 180,
}));

const initial = { temp: 24, state: "WAITING_FOR_HEAT", left: WINDOW_S, settle: 0, seeds: 0, emails: [], auto: false, phase: null };

const stamp = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });

function step(s) {
  let { temp, state, left, settle, seeds, emails, phase, auto } = s;

  if (auto) {
    if (phase === "heat") { temp = Math.min(temp + 0.9, 38); if (state === "STORED") phase = "cool"; }
    else if (phase === "cool") { temp = Math.max(temp - 0.6, 26); if (state === "READY_FOR_COLLECTION") { phase = "hold"; settle = 8; } }
    else if (phase === "hold") { settle -= 1; if (settle <= 0) { state = "AWAITING_EMPTY"; settle = 6; phase = "done"; } }
    else if (phase === "done" && state === "WAITING_FOR_HEAT") { auto = false; phase = null; }
  }

  switch (state) {
    case "WAITING_FOR_HEAT":
      if (temp >= FIRE_C) {
        state = "COLLECTING"; left = WINDOW_S; seeds = 0;
        emails = [{ id: "e1", title: "AshVault: intake opened", body: `Local sensor reached ${temp.toFixed(1)}°C. Doors open for 20 s.`, at: stamp() }];
      }
      break;
    case "COLLECTING":
      left -= 1;
      if (left <= 14 && seeds < SEED_SLOTS.length) seeds += 1;
      if (left <= 0) { state = "CLOSING"; settle = 4; }
      break;
    case "CLOSING":
      settle -= 1;
      if (settle <= 0) state = seeds > 0 ? "STORED" : "WAITING_FOR_HEAT";
      break;
    case "STORED":
      if (temp <= COLLECTION_MAX_C && seeds > 0) {
        state = "READY_FOR_COLLECTION";
        emails = [...emails, { id: "e2", title: "AshVault: seeds ready", body: `Cooled to ${temp.toFixed(1)}°C with seeds detected. Safe to collect (demo threshold).`, at: stamp() }];
      }
      break;
    case "READY_FOR_COLLECTION":
      if (temp > COLLECTION_MAX_C) state = "STORED";
      break;
    case "AWAITING_EMPTY":
      settle -= 1;
      if (settle <= 3) seeds = 0;
      if (settle <= 0) { state = "WAITING_FOR_HEAT"; emails = []; }
      break;
    default:
  }
  return { ...s, temp, state, left, settle, seeds, emails, phase, auto };
}

function reducer(s, a) {
  switch (a.type) {
    case "tick": return step(s);
    case "temp": return { ...s, temp: a.value, auto: false, phase: null };
    case "collect": return s.state === "READY_FOR_COLLECTION" ? { ...s, state: "AWAITING_EMPTY", settle: 6 } : s;
    case "demo": return { ...initial, auto: true, phase: "heat" };
    case "reset": return initial;
    default: return s;
  }
}

const VaultSim = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [s, dispatch] = useReducer(reducer, initial);

  useEffect(() => {
    if (!inView) return undefined;
    const id = setInterval(() => dispatch({ type: "tick" }), TICK_MS);
    return () => clearInterval(id);
  }, [inView]);

  const open = s.state === "COLLECTING";
  const doorAngle = open ? 72 : 0;
  const tempPct = Math.min(Math.max((s.temp - 15) / 30, 0), 1);
  const hot = s.temp >= FIRE_C;
  const ledOn = s.seeds > 0 && s.state !== "COLLECTING";
  const sensing = s.state === "COLLECTING" && s.left <= 5;

  return (
    <div className="vault-sim" ref={ref}>
      <div className={`vs-stage${hot ? " is-hot" : ""}`}>
        <svg viewBox="0 0 260 300" role="img" aria-label={`AshVault simulation: ${LABELS[s.state]} at ${s.temp.toFixed(1)} degrees`}>
          <defs>
            <pattern id="perf" width="9" height="9" patternUnits="userSpaceOnUse">
              <rect width="9" height="9" fill="#22c55e" />
              <circle cx="4.5" cy="4.5" r="1.8" fill="#0d3b22" />
            </pattern>
          </defs>

          {/* Simulated stem */}
          <rect x="123" y="40" width="14" height="250" rx="6" fill="#16a34a" opacity="0.9" />

          {/* Perforated funnel */}
          <path d="M20 34 L240 34 L188 122 L72 122 Z" fill="url(#perf)" stroke="#4ade80" strokeWidth="1.5" />
          <rect x="70" y="118" width="120" height="8" rx="2" fill="#16a34a" />

          {/* Chamber */}
          <rect x="72" y="126" width="116" height="150" rx="6" fill="rgba(240, 244, 248, 0.08)" stroke="#e5e7eb" strokeWidth="2" />
          <rect x="72" y="270" width="116" height="8" rx="3" fill="#e5e7eb" />

          {/* Ultrasonic sensors and beam */}
          <rect x="64" y="214" width="10" height="16" rx="2" fill="#cbd5e1" />
          <rect x="186" y="214" width="10" height="16" rx="2" fill="#cbd5e1" />
          <motion.line x1="76" y1="222" x2="184" y2="222" stroke="#60a5fa" strokeWidth="1.5" strokeDasharray="3 4"
            animate={{ opacity: sensing || ledOn ? [0.2, 0.9, 0.2] : 0.12 }} transition={{ duration: 1.2, repeat: Infinity }} />

          {/* Paired doors driven by one servo through a Scotch yoke */}
          <motion.rect x="76" y="124" width="46" height="5" rx="2" fill="#f8fafc" style={{ originX: "76px", originY: "126px" }}
            initial={false} animate={{ rotate: doorAngle }} transition={{ type: "spring", stiffness: 90, damping: 14 }} />
          <motion.rect x="138" y="124" width="46" height="5" rx="2" fill="#f8fafc" style={{ originX: "184px", originY: "126px" }}
            initial={false} animate={{ rotate: -doorAngle }} transition={{ type: "spring", stiffness: 90, damping: 14 }} />

          {/* Seeds */}
          {SEED_SLOTS.slice(0, s.seeds).map((seed) => (
            <motion.ellipse key={seed.id} cx={seed.x} rx="6" ry="3.2" fill="#8b5a2b" stroke="#c08a4f" strokeWidth="0.8"
              initial={{ cy: 10, opacity: 0, rotate: 0 }}
              animate={{ cy: 262 - (seed.id % 3) * 5, opacity: s.state === "AWAITING_EMPTY" && s.settle <= 3 ? 0 : 1, rotate: seed.rot }}
              transition={{ duration: 1.1, ease: "easeIn" }} />
          ))}

          {/* Controller box with D9 LED */}
          <rect x="196" y="150" width="42" height="60" rx="6" fill="#111827" stroke="#334155" />
          <text x="217" y="168" textAnchor="middle" className="vs-svg-small">ESP32</text>
          <circle cx="217" cy="190" r="5" fill={ledOn ? "#4ade80" : "#1f2937"} stroke="#334155" />
          <text x="217" y="205" textAnchor="middle" className="vs-svg-small">D9</text>

          {/* Thermometer */}
          <rect x="22" y="140" width="16" height="120" rx="8" fill="#0b1220" stroke="#334155" />
          <motion.rect x="25" width="10" rx="5" fill={hot ? "#ff6b3d" : "#60a5fa"}
            initial={false} animate={{ y: 257 - 114 * tempPct, height: 114 * tempPct }} transition={{ duration: 0.3 }} />
          <line x1="40" x2="48" y1={257 - 114 * ((FIRE_C - 15) / 30)} y2={257 - 114 * ((FIRE_C - 15) / 30)} stroke="#ff6b3d" />
          <text x="50" y={260 - 114 * ((FIRE_C - 15) / 30)} className="vs-svg-small">35°</text>
          <line x1="40" x2="48" y1={257 - 114 * ((COLLECTION_MAX_C - 15) / 30)} y2={257 - 114 * ((COLLECTION_MAX_C - 15) / 30)} stroke="#4ade80" />
          <text x="50" y={260 - 114 * ((COLLECTION_MAX_C - 15) / 30)} className="vs-svg-small">30°</text>
        </svg>
      </div>

      <div className="vs-panel">
        <div className="vs-readout">
          <div>
            <span className="vs-k">State</span>
            <strong className={`vs-state vs-${s.state.toLowerCase()}`}>{LABELS[s.state]}</strong>
            <code className="vs-code">{s.state}</code>
          </div>
          <div>
            <span className="vs-k">Local temp</span>
            <strong>{s.temp.toFixed(1)}°C</strong>
          </div>
          <div>
            <span className="vs-k">{s.state === "COLLECTING" ? "Doors close in" : "Seeds"}</span>
            <strong>{s.state === "COLLECTING" ? `${s.left}s` : s.seeds > 0 ? "Detected" : "Empty"}</strong>
          </div>
        </div>

        <label className="vs-slider">
          <span>Warm or cool the sensor</span>
          <input type="range" min="18" max="42" step="0.5" value={s.temp}
            onChange={(e) => dispatch({ type: "temp", value: parseFloat(e.target.value) })} aria-label="Local temperature" />
          <span className="vs-slider-scale"><em>18°C</em><em>opens at 35°C</em><em>42°C</em></span>
        </label>

        <div className="vs-actions">
          <button type="button" className="vs-btn vs-btn-main" onClick={() => dispatch({ type: "demo" })}><PlayIcon width={16} />Run a full cycle</button>
          <button type="button" className="vs-btn" disabled={s.state !== "READY_FOR_COLLECTION"} onClick={() => dispatch({ type: "collect" })}>Confirm collection</button>
          <button type="button" className="vs-btn vs-btn-icon" aria-label="Reset" onClick={() => dispatch({ type: "reset" })}><ArrowPathIcon width={16} /></button>
        </div>

        <div className="vs-inbox" aria-live="polite">
          <span className="vs-k">Operator inbox</span>
          <AnimatePresence initial={false}>
            {s.emails.length === 0 && (
              <motion.p key="empty" className="vs-inbox-empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>No alerts yet. Heat the sensor past 35°C.</motion.p>
            )}
            {s.emails.map((m) => (
              <motion.div key={m.id} className="vs-mail" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <EnvelopeIcon width={18} />
                <div><strong>{m.title}</strong><span>{m.body}</span></div>
                <time>{m.at}</time>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <p className="vs-note">Thresholds and states come from the final firmware. The 20 s intake window runs at 4× speed here.</p>
      </div>
    </div>
  );
};

export default VaultSim;
