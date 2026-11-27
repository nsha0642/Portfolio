import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { XMarkIcon } from "@heroicons/react/24/outline";
import "./Projects.css";
import TumorOverlap from "./TumorOverlap";
import MarginBand from "./MarginBand";
import VaultSim from "./VaultSim";
import { useSectionReveal } from "../../utils/animations";

import banksia1 from "../../assets/projects/banksia-1.jpg";
import banksia2 from "../../assets/projects/banksia-2.jpg";
import avEsp32 from "../../assets/projects/ashvault-esp32.jpg";
import avBreadboard from "../../assets/projects/ashvault-breadboard.jpg";
import avTop from "../../assets/projects/ashvault-top.jpg";
import avElectronics from "../../assets/projects/ashvault-electronics.jpg";
import avServo from "../../assets/projects/ashvault-servo.jpg";
import avAngle from "../../assets/projects/ashvault-angle.jpg";

const STAR_LABELS = [
  { letter: "S", q: "What was asked?" },
  { letter: "T", q: "How we did that" },
  { letter: "A", q: "What our team used" },
  { letter: "R", q: "What we delivered" },
];

const StarRail = ({ steps }) => (
  <ol className="star-rail">
    {steps.map((body, i) => (
      <motion.li key={STAR_LABELS[i].q} className="star-step"
        initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, delay: 0.05 * i }}>
        <span className="star-letter" aria-hidden="true">{STAR_LABELS[i].letter}</span>
        <div className="star-body">
          <h4>{STAR_LABELS[i].q}</h4>
          {body}
        </div>
      </motion.li>
    ))}
  </ol>
);

const Chips = ({ items }) => <ul className="chips">{items.map((c) => <li key={c}>{c}</li>)}</ul>;

const Stat = ({ value, label }) => (
  <div className="cs-stat"><strong>{value}</strong><span>{label}</span></div>
);

/* ---------------- Capstone ---------------- */

const OTHER_TASKS = [
  { n: "02", title: "Boundary loss", text: "Signed-distance boundary loss, tested with fixed confidence weights. An early win reversed on retraining, so it was reported as not reproducible." },
  { n: "03", title: "Necrosis cue", text: "Relaxed background penalties where a report attributed necrosis, tested against a sham route. Dice moved by −0.17 points." },
  { n: "04", title: "Soft anatomy", text: "Replaced R-Super's hard pancreas cut-off with distance-based support. At inference it recovered tumour for +1.13 NSD points." },
];

const Capstone = () => (
  <article className="case-study" aria-labelledby="capstone-title">
    <header className="cs-header">
      <span className="cs-index">01</span>
      <div>
        <p className="cs-eyebrow">Capstone · CSEC5703 · The University of Sydney · Aug to Nov 2026</p>
        <h3 id="capstone-title" className="cs-title">What radiology reports add to pancreatic tumour segmentation</h3>
        <p className="cs-sub">
          An 8-person research team, four controlled experiments and one question from our client, Dr Ali Braytee:
          can the words in a radiology report teach a model to outline a tumour more faithfully?
        </p>
        <div className="cs-role"><span>My role</span>Task 1 co-lead: margin-conditioned targets and edge-uncertainty band · built the offline demo app</div>
      </div>
    </header>

    <div className="cs-grid">
      <div className="cs-visual"><div className="cs-sticky"><TumorOverlap /></div></div>
      <StarRail steps={[
        <>
          <p>Pancreatic cancer has a five-year survival of about 13%, and measuring a tumour needs a voxel-accurate outline drawn by an expert. Those outlines are scarce, but a radiology report comes with almost every CT scan.</p>
          <p>R-Super had shown that the size and location in a report can supervise a segmentation network. Our brief was to find out whether the report's description of the tumour <em>boundary</em> (margin, necrosis, nearby anatomy) adds anything, while the model still reads only the CT at inference.</p>
        </>,
        <>
          <p>We split report supervision into four points where text can enter training, and gave each pair one task with its own matched control:</p>
          <ul className="cs-list">
            <li><strong>Task 1 (mine):</strong> reshape the training target and set how far to trust its edge</li>
            <li><strong>Task 2:</strong> a margin-weighted boundary loss</li>
            <li><strong>Task 3:</strong> necrosis-cued background relaxation</li>
            <li><strong>Task 4:</strong> soft anatomical support, in training and at inference</li>
          </ul>
          <p>Before spending GPU time we ran a training-free test on 549 scans to check whether report-built targets sit closer to the expert outline. Every result is a paired difference with a 95% bootstrap interval, and failures stay in the denominator.</p>
        </>,
        <>
          <Chips items={["CancerVerse · 1,001 CTs, 617 patients", "PanTS", "Merlin", "MedFormer / R-Super", "PyTorch", "Llama 3.1 8B extraction", "Google Cloud A100 40/80 GB", "Cloud Storage bucket", "React (offline app)"]} />
          <p>CancerVerse was the backbone: it is the only resource that pairs each CT with its own free-text report and an expert outline, so report content and boundary accuracy can be compared on the same scan. We trained on Google Cloud A100 spot instances, and kept data, checkpoints and per-case outputs in a shared bucket for all eight members.</p>
        </>,
        <>
          <div className="cs-stats">
            <Stat value="+4.8" label="NSD points for Task 1 fine-tuning over released R-Super (17 of 20 groups better)" />
            <Stat value="+8.3" label="NSD points from 557 extra expert outlines (33 validation scans)" />
            <Stat value="+0.063" label="Dice: a patient's own report places the target better than another's" />
          </div>
          <p>We wrote up the results in a 50-page final report. Reports do help locate the tumour, but none of the four boundary methods beat its matched control. The biggest gain for the client came from adding more expert outlines (+6.7 to +8.3 NSD points). We also delivered a softer inference cut-off and an offline app for exploring every model on real scans.</p>
        </>,
      ]} />
    </div>

    <section className="cs-spotlight" aria-labelledby="task1-title">
      <div className="cs-spotlight-copy">
        <p className="cs-eyebrow">Spotlight · the task I led</p>
        <h4 id="task1-title">Task 1: replace the rigid sphere with a margin-conditioned shape and edge-uncertainty band</h4>
        <p>R-Super turns the tumour size in a report into a <strong>sphere</strong> of the same volume and trusts every voxel equally. Reports often say more: that the tumour is longer in one direction, and whether its edge is clear or infiltrative.</p>
        <ul className="cs-list">
          <li>Used the reported diameters to allow an <strong>ellipsoid</strong>, adopted only when it fits the CT probabilities better.</li>
          <li>Let the <strong>margin word set a low-confidence band</strong> on both sides of the edge: narrow for clear, wide for infiltrative.</li>
          <li>Extracted size and margin with Llama 3.1 8B behind a <strong>source-text validator</strong> that rejects ducts, nodes and earlier scans.</li>
          <li>Added a <strong>gradient-conflict guard</strong> so a report target can never pull against the expert mask.</li>
        </ul>
        <p className="cs-honest">Result: fine-tuning with these targets raised boundary accuracy (NSD) from 37.99% to 42.75%. Ordinary fine-tuning gave the same gain (a −0.18 point difference over three seeds), and only 10.6% of reports mentioned a margin at all, so we reported this as a negative result.</p>
      </div>
      <MarginBand />
    </section>

    <div className="cs-tasks">
      {OTHER_TASKS.map((t) => (
        <div key={t.n} className="cs-task"><span>{t.n}</span><h5>{t.title}</h5><p>{t.text}</p></div>
      ))}
      <div className="cs-task cs-task-app">
        <span>App</span>
        <h5>Offline by design</h5>
        <p>I built a local React dashboard to compare how the models from all four tasks segment a scan. It never connects to the internet, because the images come from real patients.</p>
      </div>
    </div>
  </article>
);

/* ---------------- AshVault ---------------- */

const GALLERY = [
  { src: banksia1, alt: "Banksia cone with open woody follicles", caption: "The inspiration: a Banksia cone. Each follicle shields its seeds until fire opens it.", tag: "Banksia" },
  { src: banksia2, alt: "Weathered Banksia cone with open follicles", caption: "After release, seeds lose that shelter on hot, unstable ground.", tag: "Banksia" },
  { src: avEsp32, alt: "Soldered FireBeetle ESP32-E board", caption: "Soldered FireBeetle ESP32-E: temperature on D11, servo on D12, two ultrasonic channels.", tag: "Build" },
  { src: avBreadboard, alt: "Breadboard integration with sensors and servo", caption: "Breadboard integration with the DHT11, RCWL-1601 sonar and FS90 servo.", tag: "Build" },
  { src: avTop, alt: "AshVault prototype from above showing perforated green funnel around a stem", caption: "Split funnel closes around the stem instead of being forced over the canopy.", tag: "Prototype" },
  { src: avElectronics, alt: "AshVault prototype with exposed electronics enclosure", caption: "External electronics bay with controller and temperature module.", tag: "Prototype" },
  { src: avServo, alt: "AshVault servo bracket and door cranks", caption: "One FS90 servo drives a Scotch yoke so both doors swing together.", tag: "Prototype" },
  { src: avAngle, alt: "AshVault prototype from an angle", caption: "Fully printed PLA assembly, tested indoors with model seeds.", tag: "Prototype" },
];

const Gallery = () => {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (active === null) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") setActive((i) => (i + 1) % GALLERY.length);
      if (e.key === "ArrowLeft") setActive((i) => (i - 1 + GALLERY.length) % GALLERY.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <>
      <div className="gallery" role="list">
        {GALLERY.map((g, i) => (
          <motion.button key={g.src} type="button" role="listitem" className={`gallery-item gi-${i}`}
            onClick={() => setActive(i)} whileHover={{ y: -4 }}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}>
            <img src={g.src} alt={g.alt} loading="lazy" />
            <span className="gallery-tag">{g.tag}</span>
            <span className="gallery-caption">{g.caption}</span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {active !== null && (
          <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={GALLERY[active].alt}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}>
            <motion.figure initial={{ scale: 0.94 }} animate={{ scale: 1 }} exit={{ scale: 0.94 }} onClick={(e) => e.stopPropagation()}>
              <img src={GALLERY[active].src} alt={GALLERY[active].alt} />
              <figcaption>{GALLERY[active].caption}</figcaption>
              <button type="button" className="lightbox-close" aria-label="Close" onClick={() => setActive(null)}><XMarkIcon width={22} /></button>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const AshVault = () => (
  <article className="case-study case-ashvault" aria-labelledby="ashvault-title">
    <header className="cs-header">
      <span className="cs-index">02</span>
      <div>
        <p className="cs-eyebrow">Pervasive Computing · COMP5047 · The University of Sydney · 2026</p>
        <h3 id="ashvault-title" className="cs-title">AshVault: a heat-aware Banksia seed vault</h3>
        <p className="cs-sub">
          Fire opens a Banksia's woody follicles, but it cannot promise the ground is ready for the seeds. AshVault catches
          the seeds after natural release, shelters them while it is hot, and tells a person when it has cooled down.
        </p>
        <div className="cs-role"><span>Team</span>4 members · hardware, firmware, dashboard and AI integration</div>
      </div>
    </header>

    <div className="cs-grid">
      <div className="cs-visual"><div className="cs-sticky"><VaultSim /></div></div>
      <StarRail steps={[
        <>
          <p>The brief was to design a context-aware device with a more-than-human focus. We chose <em>Banksia canei</em>, a serotinous species that keeps its seeds in woody follicles until fire opens them.</p>
          <p>Once released, the seeds are exposed on hot, dry ground. After the 2019 to 2020 bushfires, one isolated population had no surviving plants and no remaining seed bank.</p>
        </>,
        <>
          <p>Our rule was <strong>restrained intervention</strong>: the device never forces a follicle open. It only shelters seeds for a short time after the plant releases them. The design went through three stages:</p>
          <ul className="cs-list">
            <li><strong>Sketch:</strong> a split annular collector that closes around a stem.</li>
            <li><strong>CAD and electronics:</strong> modelled in Fusion 360 and SolidWorks, then wired on a breadboard.</li>
            <li><strong>Integration:</strong> one servo drives a Scotch yoke so both doors move together.</li>
          </ul>
          <p>The firmware is a state machine: open at 35°C, close after 20 s, mark seeds ready once the chamber cools to 30°C and two sonar channels agree.</p>
        </>,
        <>
          <Chips items={["FireBeetle 2 ESP32-E", "DHT11 temperature", "2× RCWL-1601 ultrasonic", "FS90 servo + Scotch yoke", "PLA, 12 printed part types", "C++ / PlatformIO", "Python SMTP service", "Open-Meteo weather", "Gemini (advisory only)"]} />
          <p>The ESP32 hosts its own live dashboard. Gemini writes short explanations of what the vault is sensing, but every door and readiness decision stays with the controller's own rules.</p>
        </>,
        <>
          <div className="cs-stats">
            <Stat value="7" label="firmware states, from waiting for heat to re-armed" />
            <Stat value="2" label="email alerts: intake opened, then seeds ready" />
            <Stat value="1 s" label="live dashboard refresh, with local fallbacks if AI or network fails" />
          </div>
          <p>We built a working indoor prototype with a heat-triggered intake, timed closing, seed sensing, two email alerts and a live dashboard. We were also clear about its limits: PLA is not fire-rated, and a field version would need a metal body, trials with real seeds, and input from ecologists and Traditional Owners.</p>
        </>,
      ]} />
    </div>

    <div className="cs-gallery-head">
      <p className="cs-eyebrow">From cone to prototype</p>
      <h4>Banksia, build and final device</h4>
    </div>
    <Gallery />
  </article>
);

const Projects = () => {
  const ref = useRef(null);
  useSectionReveal(ref, { targets: ".projects-head" });
  return (
    <section id="projects" className="projects-showcase" ref={ref}>
      <div className="projects-head">
        <p className="section-kicker">SELECTED WORK</p>
        <h2 className="section-title">Projects</h2>
        <p className="projects-lede">Each project follows the same four steps: what was asked, how we did it, what we used and what we delivered.</p>
      </div>
      <Capstone />
      <AshVault />
    </section>
  );
};

export default Projects;
