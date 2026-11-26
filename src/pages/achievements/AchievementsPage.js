import React, { Component } from "react";
import Header from "../../components/header/Header";
import TopButton from "../../components/topButton/TopButton";
import Achievement from "../../containers/achievement/Achievement";
import "./AchievementsPage.css";

class AchievementsPage extends Component {
  componentDidMount() {
    document.title = "Achievements | RIAD MAHAMUD PIASH";
  }

  render() {
    const theme = this.props.theme;
    return (
      <div className="achievements-page">
        <Header theme={theme} />
        <Achievement theme={theme} />
        <TopButton theme={theme} />
      </div>
    );
  }
}

export default AchievementsPage;
