import React from "react";
import Project from "./Project";

const projectsData = [
  {
    title: "PaymentsOps — Payment Operations Platform",

    specialty: "Backend & operational systems",

    imageSrc: "/images/portfolio-paymentsops-current.jpg",

    githubLink: "https://github.com/keithgaines/PaymentsOps",

    liveSiteLink: "https://payments-operations-platform.vercel.app/",

    technologiesUsed:
      "Next.js, React, TypeScript, ASP.NET Core, PostgreSQL",

    problem:
      "Payments teams need a clear way to review transaction activity, find merchant context, and investigate operational issues.",

    solution:
      "Built dashboard views and API capabilities for merchants, transactions, and analytics, including transaction filtering, KPI reporting, and investigation workflows. The demo uses seeded transaction and merchant data to demonstrate API integration, relational data modeling, and operational workflow design.",

    featured: true,
    caseStudyLink: "#paymentsops-case-study",
  },

  {
    title: "Photosnap Platform Modernization",

    specialty: "Platform modernization",
    caseStudyLink: "#photosnap-case-study",

    imageSrc: "/images/portfolio-photosnap-current.jpg",

    githubLink:
      "https://github.com/keithgaines/Photosnap-Platform-Modernization",

    liveSiteLink: "https://photosnapchallenge.vercel.app/",

    technologiesUsed:
      "React, TypeScript, Vite, Static Rendering, Vercel",

    problem:
      "The original photography site needed a more complete product experience and a dependable, responsive frontend.",

    solution:
      "Built a static editorial photography experience with searchable stories, responsive layouts, saved stories, and a creator studio. Saved stories and drafts stay in browser storage; the public site does not include authentication, publishing, or payment processing.",
  },

  {
    title: "StreamerOps MVP — Stream Scheduler",
    specialty: "Privacy-first product engineering",
    imageSrc: "/images/StreamerOps%20%E2%80%94%20Stream%20scheduler.png",
    liveSiteLink: "https://streamerops-mvp.vercel.app/schedule",
    technologiesUsed: "Next.js, React, TypeScript, Vercel, GitHub Actions",
    problem:
      "Streamers need to plan weekly broadcasts and preview community announcements without connecting accounts or introducing unnecessary data storage.",
    solution:
      "Built a synthetic-data scheduler with manual timezone selection and simulated Discord announcements. The demo has no accounts, durable storage, or real publishing, and runs on free infrastructure.",
  },
  {
    title: "Galleria — Interactive Art Gallery Experience",

    specialty: "Responsive frontend engineering",

    imageSrc: "/images/portfolio-galleria-current.jpg",

    githubLink: "https://github.com/keithgaines/GalleriaSlideshow",

    liveSiteLink: "https://slideshowreact.vercel.app/",

    technologiesUsed:
      "React, React Router, JavaScript, Responsive CSS",

    problem:
      "The gallery needed a more polished way to browse artwork and move through a slideshow across screen sizes.",

    solution:
      "Refined the responsive gallery and slideshow experience with clearer visual hierarchy, artwork details, sequential navigation, and a lightbox.",
  },
];

const ProjectsList = () => {
  const featured = projectsData.find((p) => p.featured);

  const rest = projectsData.filter((p) => !p.featured);

  return (
    <section className="projects" id="projects" aria-labelledby="projects-title">
      <div className="section-heading">
        <p className="section-eyebrow">Selected Projects</p>

        <h2 id="projects-title">Selected engineering projects</h2>

        <p className="section-description">
          Portfolio case studies in operational systems, application modernization,
          privacy-first product design, and responsive interfaces.
        </p>
      </div>

      {featured && (
        <div className="featured">
          <Project {...featured} />
        </div>
      )}

      <div className="projectscontainer">
        {rest.map((project) => (
          <Project key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsList;
