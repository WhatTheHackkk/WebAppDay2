import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./About.css";

export default function About() {
    return (
        <section className="about">
            <div className="about-content">
                <h2 className="about-heading glow-text">
                    About <span className="animated-gradient">Me</span>
                </h2>

                <p className="about-text">
                    I’m a developer driven by curiosity and precision. I enjoy
                    solving complex problems, refining user experiences, and
                    writing code that scales gracefully over time.
                </p>

                <p className="about-text">
                    My workflow blends strong technical foundations with an eye
                    for detail—ensuring every project feels fast, fluid, and
                    thoughtfully designed. I constantly explore modern tools
                    and patterns to stay ahead in an ever-evolving ecosystem.
                </p>
            </div>

            {/* STATS */}
            <div className="stats">
                <div className="stat-box">
                    <h3>80+</h3>
                    <p>Clients Helped</p>
                </div>

                <div className="stat-box">
                    <h3>⭐ 4.9</h3>
                    <p>GitHub Rating</p>
                </div>

                <div className="stat-box">
                    <h3>97%</h3>
                    <p>Satisfaction</p>
                </div>
            </div>

            {/* SOCIALS */}
            <div className="social-line">
                <a
                    href="https://www.linkedin.com/in/roshvinroshan7/"
                    target="_blank"
                    rel="noreferrer"
                    className="social-link"
                >
                    <FaLinkedin />
                    <span>Connect on LinkedIn</span>
                </a>

                <span className="glow-separator">|</span>

                <a
                    href="https://github.com/WhatTheHackkk"
                    target="_blank"
                    rel="noreferrer"
                    className="social-link"
                >
                    <FaGithub />
                    <span>Check my GitHub</span>
                </a>
            </div>
        </section>
    );
}
