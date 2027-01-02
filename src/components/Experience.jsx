import React from "react";

const experiences = [
  {
    company: "HealthTrust Performance Group",
    role: "Senior Application Engineer",
    timeframe: "August 2026 – Present",
    description:
      "Contribute to the architecture and development of a greenfield enterprise data platform using .NET, C#, SQL, and React.",
    highlights: [
      "Design APIs, application services, and database operations for multi-source data ingestion and processing",
      "Build validation and reconciliation workflows to resolve data discrepancies",
      "Optimize SQL queries and backend processing logic for performance and maintainability",
      "Collaborate on technical architecture and delivery using Azure DevOps and GitHub Actions",
    ],
  },
  {
    company: "Celero Commerce",

    role: "Full Stack Engineer",

    timeframe: "November 2023 – April 2026",

    description:
      "Worked on production application systems in a payments-focused environment, supporting backend services, frontend features, integrations, and operational workflows.",

    highlights: [
      "Optimized LINQ queries and data aggregation for a production feature, reducing database read/write queries by 70%",
      "Implemented backend audit controls that preserve immutable system-generated notes",
      "Mentored a junior engineer in backend architecture and API design",
      "Supported payment-adjacent business workflows and internal systems",
      "Worked with APIs, integrations, databases, and production troubleshooting",
      "Contributed to system reliability, performance, and maintainability",
      "Collaborated across engineering, support, and business operations teams",
    ],
  },

  {
    company: "Celero Commerce",

    role: "Cloud Operations Engineer",

    timeframe: "August 2022 – November 2023",

    description:
      "Supported infrastructure, systems, and user-facing technical operations before transitioning into software engineering.",

    highlights: [
      "Implemented single sign-on across 150+ vendor applications",
      "Automated internal onboarding and offboarding with PowerShell and Azure CLI",
      "Troubleshot infrastructure and production-impacting issues",
      "Supported internal users, systems, and operational environments",
      "Built a strong foundation in diagnostics, escalation, and reliability",
      "Developed business context that later informed engineering work",
    ],
  },
];

const Experience = () => {
  return (
    <section className="experience" id="experience" aria-labelledby="experience-title">
      <div className="section-heading">
        <p className="section-eyebrow">Selected professional experience</p>

        <h2 id="experience-title">Engineering & Operational Experience</h2>

        <p className="section-description">
          Experience spanning software engineering, infrastructure support,
          operational tooling, and production system troubleshooting.
        </p>
      </div>

      <div className="experience-list">
        {experiences.map((experience) => (
          <article
            className="experience-card"
            key={`${experience.company}-${experience.role}`}
          >
            <div className="experience-header">
              <div>
                <h3>{experience.role}</h3>

                <p className="experience-company">{experience.company}</p>
              </div>

              <span className="experience-timeframe">
                {experience.timeframe}
              </span>
            </div>

            <p className="experience-description">{experience.description}</p>

            <ul className="experience-highlights">
              {experience.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
