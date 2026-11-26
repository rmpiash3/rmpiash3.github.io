import React, { Component } from "react";
import "./Header.css";
import { NavLink, Link } from "react-router-dom";
import { greeting, settings } from "../../portfolio.js";

const navItems = [
  ["/home", "Home"],
  ["/research", "Research"],
  ["/projects", "Projects"],
  ["/publications", "Publications"],
  ["/experience", "Experience"],
  ["/education", "Education"],
  ["/skill", "Skills"],
];

const galleryItems = [
  ["/moments", "Photo Gallery"],
  ["/moments/icmmpe-2026", "ICMMPE 2026"],
  ["/achievements", "Achievements"],
  ["/catia-works", "CATIA Works"],
];

class Header extends Component {
  render() {
    const theme = this.props.theme;
    const link = settings.isSplash ? "/splash" : "/home";
    return (
      <div className="header-shell">
        <header className="header">
          <NavLink to={link} tag={Link} className="logo" aria-label="RIAD MAHAMUD PIASH home">
            <img
              className="logo-avatar"
              src={require("../../assests/images/RM_PIASH.webp")}
              alt=""
            />
            <span className="logo-name" style={{ color: theme.text }}>
              {greeting.logo_name}
            </span>
          </NavLink>
          <input className="menu-btn" type="checkbox" id="menu-btn" aria-label="Toggle navigation" />
          <label className="menu-icon" htmlFor="menu-btn" aria-label="Toggle navigation menu">
            <span className="navicon"></span>
          </label>
          <nav aria-label="Primary navigation">
            <ul className="menu" style={{ backgroundColor: theme.body }}>
              {navItems.map(([path, label]) => (
                <li key={path}>
                  <NavLink
                    to={path}
                    tag={Link}
                    activeStyle={{ fontWeight: "bold" }}
                    style={{ color: theme.text }}
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
              <li className="dropdown-nav">
                <NavLink
                  to="/moments"
                  tag={Link}
                  className="dropdown-trigger"
                  activeStyle={{ fontWeight: "bold" }}
                  style={{ color: theme.text }}
                >
                  Gallery <span className="dropdown-caret" aria-hidden="true"></span>
                </NavLink>
                <div className="dropdown-menu" style={{ backgroundColor: theme.body }}>
                  {galleryItems.map(([path, label]) => (
                    <NavLink
                      key={path}
                      to={path}
                      tag={Link}
                      activeStyle={{ fontWeight: "bold" }}
                      style={{ color: theme.text }}
                    >
                      {label}
                    </NavLink>
                  ))}
                </div>
              </li>
              <li>
                <NavLink
                  to="/contact"
                  tag={Link}
                  activeStyle={{ fontWeight: "bold" }}
                  style={{ color: theme.text }}
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </nav>
        </header>
      </div>
    );
  }
}

export default Header;
