import React from "react";

const capabilityGroups = [
  {
    title: "Backend Engineering",

    items: [
      "REST API Design",
      "ASP.NET Core",
      "Entity Framework Core",
      "PostgreSQL",
      "Relational Data Modeling",
      "Authentication & Authorization",
    ],
  },

  {
    title: "Data Engineering",

    items: [
      "Multi-source Data Processing",
      "Data Validation & Reconciliation",
      "SQL Performance Optimization",
      "Data Integrity & Audit Controls",
      "Enterprise System Integration",
      "Application Services",
    ],
  },

  {
    title: "Cloud & Infrastructure",

    items: [
      "Azure App Service",
      "AWS",
      "Vercel",
      "CI/CD Pipelines",
      "Deployment Automation",
      "Environment Configuration",
    ],
  },

  {
    title: "Full-Stack & Operational Systems",

    items: [
      "React, Next.js & TypeScript",
      "Responsive UI Architecture",
      "Transaction Investigation Workflows",
      "Performance Optimization",
      "Production Troubleshooting",
      "Infrastructure Support",
    ],
  },
];

const Capabilities = () => {
  return (
    <section className="capabilities">
      <div className="section-heading">
        <p className="section-eyebrow">Engineering Capabilities</p>

        <h2>Systems, Platforms, and Operational Tooling</h2>

        <p className="section-description">
          Backend and data systems supported by cloud infrastructure, automation,
          and full-stack delivery.
        </p>
      </div>

      <div className="capabilities-grid">
        {capabilityGroups.map((group) => (
          <article className="capability-card" key={group.title}>
            <h3>{group.title}</h3>

            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Capabilities;
