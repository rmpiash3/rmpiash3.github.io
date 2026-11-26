import React from "react";
import "./skillLanguage.css";
import { sLanguage } from "../../portfolio";

export default function SkillLanguage() {
  if (!sLanguage.viewSkillBars) return null;
  return (
    <section className="language-section" aria-labelledby="language-heading">
      <div className="lskills-heading">
        <p>Scientific computing</p>
        <h1 id="language-heading">Languages & Frameworks</h1>
      </div>
      <div className="language-capability-grid">
        {sLanguage.experience.map((exp) => (
          <article className="language-capability" key={exp.Stack}>
            <span>{exp.level}</span>
            <h2>{exp.Stack}</h2>
            <p>{exp.evidence}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
