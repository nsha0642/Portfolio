import React, { useRef } from "react";
import { motion } from "framer-motion";
import { AcademicCapIcon } from "@heroicons/react/24/outline";
import "./Education.css";
import DonBosco from "../../assets/DonBosco.jpg";
import Srm from "../../assets/Srm.jpeg";
import Sydney from "../../assets/Sydney.png";
import { hoverLift, useSectionReveal } from "../../utils/animations";

const Education = () => {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef, { targets: ".education-card" });

  return (
    <section id="education" className="education-section" ref={sectionRef}>
      <div className="floating-background">
        <div className="circle small"></div>
        <div className="circle medium"></div>
        <div className="circle large"></div>
      </div>

      <div className="container fade-in-page">
        <p className="section-kicker">WHERE I STUDIED</p>
        <h2 className="section-title">Education</h2>

        <div className="education-timeline">
          <motion.article className="education-card" {...hoverLift}>
            <div className="edu-image">
              <img src={Sydney} alt="University of Sydney" />
            </div>
            <div className="edu-details">
              <h3>
                <AcademicCapIcon width={22} height={22} aria-hidden="true" /> Master of Computer
                Science
              </h3>
              <p className="edu-institute">The University of Sydney (2025 – present)</p>
              <p className="edu-desc">
                Specialising in <strong>Human-Computer Interaction (HCI)</strong>, with a current{" "}
                <strong>WAM of 73/100</strong>. Expected to finish in December 2026.
              </p>
            </div>
          </motion.article>

          <motion.article className="education-card" {...hoverLift}>
            <div className="edu-image">
              <img src={Srm} alt="SRM TRP Engineering College" />
            </div>
            <div className="edu-details">
              <h3>B.E. Mechanical Engineering</h3>
              <p className="edu-institute">SRM TRP Engineering College (2021)</p>
              <p className="edu-desc">
                Graduated with a <strong>CGPA of 8.22/10</strong>.
              </p>
            </div>
          </motion.article>

          <motion.article className="education-card" {...hoverLift}>
            <div className="edu-image">
              <img src={DonBosco} alt="Don Bosco Matric Higher Secondary School" />
            </div>
            <div className="edu-details">
              <h3>Higher Secondary Education</h3>
              <p className="edu-institute">Don Bosco Mat. Hr. Sec. School</p>
              <p className="edu-desc">
                Scored <strong>93.5%</strong> in the secondary (Class 10) exams and{" "}
                <strong>79.5%</strong> in the higher secondary (Class 12) exams.
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};

export default Education;
