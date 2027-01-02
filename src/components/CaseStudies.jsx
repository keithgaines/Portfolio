import React from "react";

const systems = [
  {
    id: "paymentsops-case-study",
    name: "PaymentsOps",
    subtitle: "Payment operations dashboard and API",
    problem: "Operations teams need a single view of payment activity, merchant context, and exceptions to support transaction review and investigation.",
    architecture: [
      ["Operations user", "Filters, dashboard, investigation drawer"],
      ["Next.js application", "Server-rendered page and API client"],
      ["ASP.NET Core API", "Merchant, transaction, analytics endpoints"],
      ["PostgreSQL", "Relational operational data"],
    ],
    decisions: [
      ["Separate UI and API", "Keeps presentation concerns apart from operational data access and processing."],
      ["Server-side data access", "The page requests dashboard data through a small API client; filtering is represented in URL search parameters."],
      ["Explicit analytics semantics", "Approval reporting is calculated from approved transactions so the metric has a clear operational meaning."],
    ],
    verification: [
      "Live dashboard loads merchant and transaction data from the backend API.",
      "Transaction filtering and investigation detail workflows are available in the UI.",
      "The demo uses seeded data; figures shown are illustrative and are not production performance results.",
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
