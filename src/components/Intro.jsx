import React from "react";

const Intro = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-eyebrow">Senior Application Engineer · Backend & Data Systems</p>

        <h1>
          I build APIs, data workflows, and useful business applications.
        </h1>

        <p className="hero-subtitle">
          I’m Keith Gaines. My current focus is backend systems that process,
          validate, and reconcile data from multiple sources. My project work
          also spans React and TypeScript interfaces, .NET APIs, relational
          databases, and cloud delivery.
        </p>

        <div className="hero-links">
          <a
            href="https://github.com/keithgaines"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/keithgaines/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

export default Intro;
