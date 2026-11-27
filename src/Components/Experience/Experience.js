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
    intro: "Front-end developer, business analyst and tester on two client projects.",
    stories: [
      {
        title: "Partner portal for a coworking company, built from scratch",
        steps: [
          "The client wanted a partner portal and dashboards linked to their main website. Their own staff also needed to update partner content without waiting on developers.",
          "Gathered requirements with the client and wrote the business use cases for the web and mobile apps. Reviewed the Figma prototypes with the UX team and suggested changes to the navigation. Built the portal with a shared login and real-time sync to the website, so content changes showed up on the live site straight away.",
          "React.js, state management, REST APIs, Figma, form validation, and browser dev tools for debugging.",
          "Demoed working builds before UAT, supported the client through UAT, and fixed the bugs they raised until sign-off. The portal went live and the client's stakeholders gave positive feedback.",
        ],
      },
      {
        title: "Support ticket portal for a global professional services firm",
        steps: [
          "The client's support teams needed a portal to track and manage the tickets they raised. The existing ticket page had layout problems and functional bugs that confused users.",
          "Led development of the portal and built proofs of concept for new components and dashboards. Redesigned the ticket management flow so users made fewer navigation mistakes, and helped move legacy components into new modules.",
          "React.js, Figma, reusable UI components, state management, the client's ticketing APIs, and responsive layouts.",
          "A cleaner, more reliable ticket page that worked across screen sizes, which the support teams used to track and manage their tickets.",
        ],
      },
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

const STEP_LABELS = [
  { letter: "S", label: "What was asked" },
  { letter: "T", label: "What I did" },
  { letter: "A", label: "What I used" },
  { letter: "R", label: "What I delivered" },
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
              {item.intro && <p className="experience-intro">{item.intro}</p>}
              {item.points && <ul className="experience-list">{item.points.map((point) => <li key={point}>{point}</li>)}</ul>}
              {item.stories && item.stories.map((story) => (
                <div className="exp-story" key={story.title}>
                  <h4>{story.title}</h4>
                  <dl className="exp-star">
                    {story.steps.map((text, i) => (
                      <div className="exp-star-row" key={STEP_LABELS[i].label}>
                        <dt><span aria-hidden="true">{STEP_LABELS[i].letter}</span>{STEP_LABELS[i].label}</dt>
                        <dd>{text}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
