import React from "react";

const systems = [
  {
    id: "paymentsops-case-study",
    name: "PaymentsOps",
    subtitle: "Payment operations dashboard and API",
    problem: "Operations teams need to trace dashboard totals back to individual transactions. After the migration, the dashboard and API reported different approval rates because they read from separate datasets.",
    architecture: [
      ["Operations user", "Filters, dashboard, investigation drawer"],
      ["Next.js on Vercel", "Server-rendered dashboard and URL filters"],
      ["ASP.NET Core on Vercel", "Merchant, transaction, and analytics endpoints"],
      ["Neon PostgreSQL", "Seeded records accessed through EF Core"],
    ],
    decisions: [
      ["Move the demo off Azure", "I moved the ASP.NET Core API to Vercel and set up the demo database on Neon, keeping the frontend and API independently deployable."],
      ["Use one source of data", "I configured Vercel to forward dashboard API requests to the same ASP.NET Core endpoints that serve direct API requests."],
      ["Define each metric", "Payment volume sums approved amounts only. The approval rate divides approved transactions by all transactions."],
    ],
    verification: [
      "I compared responses from both domains for all 25 merchants, the latest 100 transactions, filtered results, and the analytics summary. They matched.",
      "The dashboard and API agreed on 143 approvals out of 500 transactions (28.6%). The dashboard rounded $67,317.55 in approved volume to $67,318.",
      "These figures describe a seeded demo dataset. The app does not process real payments.",
    ],
  },
  {
    id: "photosnap-case-study",
    name: "Photosnap Platform Modernization",
    subtitle: "Static photography storytelling experience",
    problem: "The project needed a coherent, responsive editorial experience with browseable stories and a lightweight creator flow.",
    architecture: [
      ["Visitor", "Browse, search, save stories"],
      ["React application", "Vite build and static rendering"],
      ["Static assets", "Pre-rendered pages, images, story content"],
      ["Browser storage", "Local saved stories and draft state"],
    ],
    decisions: [
      ["Static delivery", "Pre-rendered pages keep the public experience simple to host and avoid introducing an unnecessary application backend."],
      ["Local-only creator state", "Saved stories and drafts remain in the visitor’s browser; the demo does not claim accounts or cloud publishing."],
      ["Scope transparency", "The interface labels the project as a portfolio concept without live accounts or billing."],
    ],
    verification: [
      "Public Vercel demo loads the editorial home and story routes.",
      "Saved-story and studio experiences use browser-local state.",
      "No measured performance or accessibility score is claimed here; those require a repeatable audit.",
    ],
  },
];

function Architecture({ items }) {
  return (
    <ol className="case-architecture" aria-label="High-level architecture">
      {items.map(([name, detail], index) => (
        <li key={name}>
          <span className="case-step">{String(index + 1).padStart(2, "0")}</span>
          <div><strong>{name}</strong><p>{detail}</p></div>
          {index < items.length - 1 && <span className="case-arrow" aria-hidden="true">↓</span>}
        </li>
      ))}
    </ol>
  );
}

function CaseStudy({ study }) {
  return (
    <article className="case-study" id={study.id}>
      <header className="case-study-heading">
        <p className="section-eyebrow">Engineering case study</p>
        <h3>{study.name}</h3>
        <p>{study.subtitle}</p>
      </header>
      <div className="case-study-grid">
        <section>
          <h4>Problem</h4>
          <p>{study.problem}</p>
        </section>
        <section>
          <h4>Architecture</h4>
          <Architecture items={study.architecture} />
        </section>
        <section>
          <h4>Key decisions</h4>
          <ul>{study.decisions.map(([decision, reason]) => <li key={decision}><strong>{decision}</strong><p>{reason}</p></li>)}</ul>
        </section>
        <section>
          <h4>Verification and limits</h4>
          <ul>{study.verification.map(item => <li key={item}>{item}</li>)}</ul>
        </section>
      </div>
    </article>
  );
}

export default function CaseStudies() {
  return (
    <section className="case-studies" aria-labelledby="case-studies-title">
      <div className="section-heading">
        <p className="section-eyebrow">How the systems fit together</p>
        <h2 id="case-studies-title">Engineering case studies</h2>
        <p className="section-description">Architecture, implementation choices, and what has been verified in each live demo.</p>
      </div>
      {systems.map(study => <CaseStudy key={study.id} study={study} />)}
    </section>
  );
}
