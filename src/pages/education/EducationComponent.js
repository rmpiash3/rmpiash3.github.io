import React, { Component } from "react";
import Header from "../../components/header/Header";
import TopButton from "../../components/topButton/TopButton";
import Educations from "../../containers/education/Educations";
import Certifications from "../../containers/certifications/Certifications";
import CompetitiveSites from "../../components/competitiveSites/CompetitiveSites";
import EducationImg from "./EducationImg";
import { competitiveSites } from "../../portfolio";
import "./EducationComponent.css";
import { Fade } from "react-reveal";

class Education extends Component {
  componentDidMount() {
    document.title = "Education | RIAD MAHAMUD PIASH";
  }

  render() {
    const theme = this.props.theme;
    return (
      <div className="education-main">
        <Header theme={this.props.theme} />
        <div className="basic-education">
          <Fade bottom duration={2000} distance="40px">
            <div className="heading-div">
              <div className="heading-img-div">
                {/* <img
									src={require("../../assests/images/education.svg")}
									alt=""
								/> */}
                <EducationImg theme={theme} />
              </div>
              <div className="heading-text-div">
                <p className="education-eyebrow">Academic Profile</p>
                <h1 className="heading-text" style={{ color: theme.text }}>
                  Education & Research Training
                </h1>
                <h3 className="heading-sub-text" style={{ color: theme.text }}>
                  Mechanical Engineering foundation shaped toward battery digital twin, electro-thermal safety, and fully funded PhD applications.
                </h3>
                <div className="education-quick-stats" aria-label="Education summary">
                  <span>Diploma CGPA 3.86</span>
                  <span>B.Sc. CGPA 3.34</span>
                  <span>M.Sc. CGPA 3.92</span>
                </div>
                <CompetitiveSites logos={competitiveSites.competitiveSites} />
              </div>
            </div>
          </Fade>
          <Educations theme={this.props.theme} />
          <Certifications theme={this.props.theme} />
        </div>
        <TopButton theme={this.props.theme} />
      </div>
    );
  }
}

export default Education;
