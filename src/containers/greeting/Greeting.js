import React from "react";
import "./Greeting.css";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import Button from "../../components/button/Button";
import { greeting } from "../../portfolio";
import FeelingProud from "./FeelingProud";

export default function Greeting(props) {
  const theme = props.theme;
  return (
    <div className="greet-main" id="greeting">
      <div className="greeting-main">
        <div className="greeting-text-div">
          <div>
            <p className="greeting-eyebrow">MSc Researcher • Research Assistant • PhD Applicant 2027</p>
            <h1 className="greeting-text" style={{ color: theme.text }}>
              {greeting.title}
            </h1>
            {greeting.nickname ? (
              <h2 className="greeting-nickname" style={{ color: theme.text }}>
                {greeting.nickname}
              </h2>
            ) : null}
            <p className="greeting-text-p subTitle" style={{ color: theme.secondaryText }}>
              {greeting.subTitle}
            </p>
            <div className="greeting-focus" aria-label="Research focus areas">
              {greeting.focusAreas.map((focus) => (
                <span key={focus}>{focus}</span>
              ))}
            </div>
            <SocialMedia theme={theme} />
            <div className="button-greeting-div">
              <Button
                text="View Research"
                newTab={false}
                href="#/research"
                theme={theme}
                className="portfolio-repo-btn"
              />
              <Button
                text="Download Academic CV"
                newTab={true}
                href={greeting.resumeLink}
                theme={theme}
                className="portfolio-repo-btn"
              />
            </div>
          </div>
        </div>
        <div className="greeting-image-div">
          <FeelingProud theme={theme} />
        </div>
      </div>
    </div>
  );
}
