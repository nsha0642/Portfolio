import React, { useRef } from "react";
import { motion } from "framer-motion";
import { BriefcaseIcon } from "@heroicons/react/24/outline";
import "./Experience.css";
import MGLogo from "../../assets/MG Motors.png";
import GELogo from "../../assets/General Electric.png";
import BCGLogo from "../../assets/BCG.png";
import InfosysLogo from "../../assets/Infosys.jpg";
import { useSectionReveal } from "../../utils/animations";

const experiences = [
  {
    company: "Infosys Private Limited",
    role: "Systems Engineer",
    period: "NOV 2021 — SEP 2024",
    logo: InfosysLogo,
    label: "Professional",
    points: [
      "Built and improved web applications for business clients, including meeting room booking and booking management tools used in day-to-day operations.",
      "Worked across the whole delivery cycle: requirements, development, testing, deployment support and fixes after release.",
      "Worked closely with designers, testers, business teams and clients to pin down requirements and sort out issues before delivery.",
      "Debugged and fixed production issues to keep business-critical applications running.",
      "Took part in code reviews and testing to keep the codebase clean and easy to maintain.",
      "Demoed finished modules to stakeholders and worked their feedback in before sign-off.",
    ],
  },
  {
    company: "BCG",
    role: "Experience Design Module",
    period: "APR — JUN 2020",
    logo: BCGLogo,
    label: "Internship",
    points: ["Created personas, user journeys and wireframes for digital transformation scenarios, using design thinking and HCI methods."],
  },
  {
    company: "General Electric",
    role: "Process Analysis Internship",
    period: "DEC 2019 — FEB 2020",
    logo: GELogo,
    label: "Internship",
    points: ["Mapped enterprise workflows with BPMN and fishbone analysis, and found quality-control steps that could be automated."],
  },
  {
    company: "MG Nurture",
    role: "Customer Research Internship",
    period: "MAY — JUL 2019",
    logo: MGLogo,
    label: "Internship",
    points: ["Ran customer research for upcoming SUV launches and turned the survey results into product and marketing insights."],
  },
];

const Experience = () => {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef, { targets: ".experience-summary" });

  return (
    <section id="experience" className="experience-section" ref={sectionRef}>
      <div className="container experience-container">
        <p className="section-kicker">THE JOURNEY SO FAR</p>
        <h2 className="section-title">Experience</h2>
        <p className="experience-summary">2.8 years as a Systems Engineer at Infosys, plus three internships in customer research, process analysis and experience design.</p>
        <div className="experience-grid">
          {experiences.map((item) => (
            <motion.article className="experience-card" key={`${item.company}-${item.period}`} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .55, ease: "easeOut" }}>
              <span className="timeline-dot" />
              <div className="experience-card-header">
                <div className="experience-logo-wrapper">
                  {item.logo ? <img src={item.logo} alt="" className="experience-logo" /> : <BriefcaseIcon width={30} />}
                </div>
                <div className="experience-heading">
                  <span className="experience-label">{item.label}</span>
                  <h3>{item.company}</h3>
                  <p>{item.role}</p>
                </div>
                <time>{item.period}</time>
              </div>
              <ul className="experience-list">{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
