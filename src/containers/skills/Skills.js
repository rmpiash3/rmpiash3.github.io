import React from "react";
import "./Skills.css";
import SkillSection from "./SkillSection";
import { Fade } from "react-reveal";

export default function Skills(props) {
  const theme = props.theme;
  return (
    <div className="main" id="skills">
      <div className="skills-header-div">
        <Fade bottom duration={2000} distance="20px">
          <h1 className="skills-header" style={{ color: theme.text }}>
            Research Capabilities & Engineering Foundation
          </h1>
          <p
            className="skills-header-subtitle"
            style={{ color: theme.secondaryText }}
          >
            A focused view of the modeling, estimation, AI-enabled systems,
            design, simulation, and communication skills that support my
            battery digital twin PhD direction.
          </p>
        </Fade>
      </div>
      <SkillSection theme={theme} />
    </div>
  );
}
