import React, { Component } from "react";
import Header from "../../components/header/Header";
import TopButton from "../../components/topButton/TopButton";
import Button from "../../components/button/Button";
import { greeting } from "../../portfolio";
import "./Research.css";

const researchPillars = [
  {
    number: "01",
    title: "DFT-informed parameters",
    description: "Connect atomistic and materials-level insights with interpretable parameters for cell-level electro-thermal models.",
    tools: "GPAW • ASE • Python",
  },
  {
    number: "02",
    title: "Electro-thermal digital twin",
    description: "Combine reduced-order physics, experimental data, and online state estimation to track internal battery behavior.",
    tools: "PyBaMM • MATLAB/Simulink • EKF/MHE",
  },
  {
    number: "03",
    title: "Short-horizon risk prediction",
    description: "Estimate uncertainty and forecast near-term thermal and electrical safety risk before operating limits are exceeded.",
    tools: "Python • PyTorch • Uncertainty analysis",
  },
  {
    number: "04",
    title: "Adaptive derating control",
    description: "Translate predicted risk into explainable power and current limits that preserve safety while retaining useful performance.",
    tools: "Control design • Optimization • BMS logic",
  },
];

const methods = [
  "Lithium-ion battery experiments and parameter identification",
  "Physics-based and reduced-order electro-thermal modeling",
  "Extended Kalman Filter and Moving Horizon Estimation",
  "Uncertainty-aware forecasting and risk metrics",
  "Adaptive derating and safety-oriented control",
  "Reproducible simulation, validation, and technical reporting",
];

class Research extends Component {
  componentDidMount() {
    document.title = "Research | RIAD MAHAMUD PIASH";
  }

  render() {
    const theme = this.props.theme;
    return (
      <div className="research-main">
        <Header theme={theme} />
        <main className="research-content">
          <section className="research-hero">
            <p className="research-kicker">Current research direction</p>
            <h1>Dynamic DFT-Informed Experimental Electro-Thermal Battery Digital Twin</h1>
            <p className="research-lead">
              For short-horizon, uncertainty-aware risk prediction and adaptive derating control—linking battery physics, measured behavior, state estimation, and safety decisions in one interpretable workflow.
            </p>
            <div className="research-status" aria-label="Academic status">
              <span>MSc research in progress</span>
              <span>Expected completion: Mar–Apr 2027</span>
              <span>Seeking fully funded PhD: USA or Germany</span>
            </div>
          </section>

          <section className="research-section" aria-labelledby="research-architecture">
            <div className="research-section-heading">
              <p>Research architecture</p>
              <h2 id="research-architecture">From material insight to real-time safety action</h2>
            </div>
            <div className="research-pillar-grid">
              {researchPillars.map((pillar) => (
                <article className="research-pillar" key={pillar.number}>
                  <span className="pillar-number">{pillar.number}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                  <small>{pillar.tools}</small>
                </article>
              ))}
            </div>
          </section>

          <section className="research-application" aria-labelledby="bess-application">
            <div>
              <p className="research-kicker">Current RA application</p>
              <h2 id="bess-application">Battery safety for tidal-lagoon energy storage</h2>
              <p>
                As a Research Assistant on <em>Sustainable Electricity Generation from Tidal Lagoons in Coastal Bangladesh: A Demonstration toward Climate-Resilient Infrastructure</em>, my focused responsibility is the safety of the lithium-ion battery energy-storage system that receives the generated electricity.
              </p>
            </div>
            <ul>
              <li>Electro-thermal state and safety monitoring</li>
              <li>Risk prediction under variable renewable charging</li>
              <li>Safe operating limits and adaptive derating concepts</li>
              <li>Model, experiment, and BMS-oriented documentation</li>
            </ul>
          </section>

          <section className="research-section" aria-labelledby="methods-heading">
            <div className="research-section-heading compact">
              <p>Methods & capability</p>
              <h2 id="methods-heading">Research methods I am developing and applying</h2>
            </div>
            <div className="method-grid">
              {methods.map((method) => <div className="method-item" key={method}>{method}</div>)}
            </div>
          </section>

          <section className="research-cta">
            <div>
              <p className="research-kicker">PhD collaboration</p>
              <h2>Open to funded PhD opportunities beginning in 2027</h2>
              <p>I am interested in groups working on battery digital twins, BMS, thermal safety, physics-informed estimation, uncertainty-aware prediction, and safety-oriented control.</p>
            </div>
            <div className="research-cta-actions">
              <Button text="Email Me" href="mailto:riadmahamudpiash@gmail.com" newTab={false} theme={theme} />
              <Button text="Academic CV" href={greeting.resumeLink} newTab={true} theme={theme} />
            </div>
          </section>
        </main>
        <TopButton theme={theme} />
      </div>
    );
  }
}

export default Research;
