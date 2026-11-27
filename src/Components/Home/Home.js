import React, { useRef } from "react";
import { motion } from "framer-motion";
import { EnvelopeIcon, MapPinIcon, PhoneIcon, GlobeAltIcon } from "@heroicons/react/24/outline";
import "./Home.css";
import { BubbleBackground } from "../AnimateUI/BubbleBackground";
import profilePic from "../../assets/profilePic.png";
import HorizonBackground from "../AnimateUI/HorizonBackground";
import { buttonMotion, useSectionReveal } from "../../utils/animations";

const Home = () => {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef, { targets: ".home-animate" });

  return (
    <section id="home" className="home-section" ref={sectionRef}>
      <HorizonBackground />
      <BubbleBackground interactive={false} className="absolute inset-0 pointer-events-none" />
      <div className="animated-bg">{[...Array(10)].map((_, i) => <div key={i} className="circle" />)}</div>

      <div className="home-hero home-animate">
        <div className="home-hero-media">
          <motion.div className="photo-panel" whileHover={{ rotate: 0, scale: 1.02 }}>
            <img src={profilePic} alt="Nishanth Shanmugasundaram" className="profile-photo" />
          </motion.div>
        </div>
        <div className="home-hero-copy">
          <p className="hero-eyebrow">SYDNEY / AVAILABLE FOR OPPORTUNITIES</p>
          <h1 className="intro-title">I build systems that feel <span className="highlight">remarkably human.</span></h1>
          <p className="hero-signature">Nishanth Shanmugasundaram</p>
          <h2 className="intro-role">Systems Engineer | Front-End Developer | HCI Specialist</h2>
          <p className="intro-desc">Computer Science student at The University of Sydney, specialising in Human-Computer Interaction, with 2.8 years of professional experience delivering digital solutions at Infosys.</p>
          <div className="button-group">
            <motion.a href="#projects" className="btn-main" {...buttonMotion}>Explore my work</motion.a>
            <motion.a href="#contact" className="btn-outline" {...buttonMotion}>Contact me</motion.a>
          </div>
          <div className="hero-proof" aria-label="Career highlights">
            <div><strong>2.8</strong><span>years at Infosys</span></div>
            <div><strong>300+</strong><span>deliveries completed</span></div>
            <div><strong>71</strong><span>current USYD WAM</span></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Contact = () => {
  const sectionRef = useRef(null);
  useSectionReveal(sectionRef, { targets: ".home-animate" });

  return (
    <section className="contact-wrap" ref={sectionRef}>
      <div id="contact" className="contact-section home-animate">
        <p className="section-kicker">LET'S BUILD SOMETHING USEFUL</p>
        <h2 className="section-title">Start a conversation</h2>
        <ul className="contact-list">
          <li><EnvelopeIcon width={22} /><a href="mailto:snishanthnirmala@gmail.com">snishanthnirmala@gmail.com</a></li>
          <li><PhoneIcon width={22} /><a href="tel:+61422252053">+61 422 252 053</a></li>
          <li><MapPinIcon width={22} /><span>Sydney, NSW, Australia</span></li>
          <li><GlobeAltIcon width={22} /><a href="https://www.linkedin.com/in/nishanth-shanmugasundaram-11a99017a/" target="_blank" rel="noreferrer">LinkedIn profile -&gt;</a></li>
        </ul>
      </div>
    </section>
  );
};

export default Home;
