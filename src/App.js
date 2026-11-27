import React, { useEffect } from "react";
import Navbar from "./Components/Navbar/Navbar";
import Home, { Contact } from "./Components/Home/Home";
import Projects from "./Components/Projects/Projects";
import Education from "./Components/Education/Education";
import Experience from "./Components/Experience/Experience";
import Achievements from "./Components/Achievements/Achievements";
import Skills from "./Components/Skills/Skills";
import ScrollPortrait from "./Components/AnimateUI/ScrollPortrait";
import { setupLenis } from "./utils/animations";
import "./styles/layout.css";

const App = () => {
  useEffect(() => setupLenis(), []);

  return (
    <>
      <Navbar />
      <ScrollPortrait />
      <main>
        <Home />
        <Projects />
        <Contact />
        <Experience />
        <Education />
        <Skills />
        <Achievements />
      </main>
    </>
  );
};

export default App;
