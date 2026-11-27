import React, { useRef } from "react";
import { motion } from "framer-motion";
import { SparklesIcon } from "@heroicons/react/24/outline";
import "./Achievements.css";
import {
  hoverLift,
  listItemVariants,
  useSectionReveal,
} from "../../utils/animations";

const Achievements = () => {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef, { targets: ".achievement-card, .section-title" });

  return (
    <section id="achievements" className="achievements-section" ref={sectionRef}>
      <div className="floating-background">
        <div className="circle small"></div>
        <div className="circle medium"></div>
        <div className="circle large"></div>
      </div>

      <div className="container achievements-container">
        <p className="section-kicker">RECOGNITION</p>
        <h2 className="section-title">Achievements</h2>

        <div className="achievements-grid">
          <motion.article className="achievement-card" {...hoverLift}>
            <h3 className="achievement-subtitle">
              <SparklesIcon width={20} height={20} aria-hidden="true" /> Recognition
            </h3>
            <ul className="achievement-list">
              {[
                "Awarded Best Team Player of the Quarter at Infosys for consistent delivery and collaboration.",
                "Ranked among the top performers in the DX unit at Infosys with a Digital Quotient score of 145, and was recognised and rewarded by leadership.",
              ].map((item) => (
                <motion.li
                  key={item}
                  variants={listItemVariants}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true, amount: 0.4 }}
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.article>

          <motion.article className="achievement-card" {...hoverLift}>
            <h3 className="achievement-subtitle">
              <SparklesIcon width={20} height={20} aria-hidden="true" /> Certifications
            </h3>
            <ul className="achievement-list">
              {[
                "Infosys Certified Front End Web Developer",
                "Infosys Certified React Professional",
                "Infosys Certified Manual Tester",
              ].map((item) => (
                <motion.li
                  key={item}
                  variants={listItemVariants}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true, amount: 0.4 }}
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.article>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
