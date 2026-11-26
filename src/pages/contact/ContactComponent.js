import React, { Component } from "react";
import Header from "../../components/header/Header";
import TopButton from "../../components/topButton/TopButton";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import Button from "../../components/button/Button";
import "./ContactComponent.css";
import { greeting, contactPageData } from "../../portfolio.js";

const ContactData = contactPageData.contactSection;

class Contact extends Component {
  componentDidMount() {
    document.title = "Contact | RIAD MAHAMUD PIASH";
  }

  render() {
    const theme = this.props.theme;
    return (
      <div className="contact-main">
        <Header theme={theme} />
        <main className="contact-content">
          <section className="contact-card">
            <div className="contact-profile-wrap">
              <img
                className="contact-profile"
                src={require(`../../assests/images/${ContactData.profile_image_path}`)}
                alt="RIAD MAHAMUD PIASH"
              />
              <span>Available for PhD discussions</span>
            </div>
            <div className="contact-copy">
              <p className="contact-kicker">Research collaboration • 2027 PhD intake</p>
              <h1 style={{ color: theme.text }}>{ContactData.title}</h1>
              <p className="contact-description" style={{ color: theme.secondaryText }}>{ContactData.description}</p>
              <div className="contact-topics" aria-label="Preferred collaboration topics">
                <span>Battery Digital Twin</span><span>BMS</span><span>Thermal Safety</span><span>State Estimation</span><span>Adaptive Control</span>
              </div>
              <SocialMedia theme={theme} />
              <div className="contact-actions">
                <Button text="Email Me" newTab={false} href="mailto:riadmahamudpiash@gmail.com" theme={theme} />
                <Button text="View Research" newTab={false} href="#/research" theme={theme} />
                <Button text="ResearchGate" newTab={true} href="https://www.researchgate.net/profile/Riad-Piash/research" theme={theme} />
                <Button text="Academic CV" newTab={true} href={greeting.resumeLink} theme={theme} />
              </div>
            </div>
          </section>
          <section className="contact-note">
            <strong>Best way to contact me</strong>
            <p>Email, LinkedIn, or ResearchGate is preferred for supervisor correspondence, funded PhD opportunities, research collaboration, and manuscript-related discussion.</p>
            <a href="mailto:riadmahamudpiash@gmail.com">riadmahamudpiash@gmail.com</a>
            <span>Gazipur, Bangladesh • Asia/Dhaka (UTC+6)</span>
          </section>
        </main>
        <TopButton theme={theme} />
      </div>
    );
  }
}

export default Contact;
