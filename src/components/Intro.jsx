import React from "react";

const Intro = () => {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-content">
        <p className="hero-eyebrow">Senior Application Engineer · Backend, Data & Cloud</p>
        <h1 id="hero-title">Keith Gaines</h1>
        <p className="hero-specialty">Backend engineering for data-intensive systems.</p>
        <p className="hero-subtitle">
          I design APIs, application services, and data processing workflows
          that validate and reconcile information from multiple sources. My
          background spans enterprise .NET applications, relational databases,
          cloud infrastructure, and reliable software delivery in regulated
          environments.
        </p>
        <div className="hero-links">
          <a href="#projects">Explore Engineering Projects</a>
          <a href="#experience">Professional Experience</a>
          <a href="https://github.com/keithgaines" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/keithgaines/" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
    </section>
  );
};

export default Intro;
