import React from "react";
import Project from "./Project";

const projectsData = [
  {
    title: "PaymentsOps — Payment Operations Platform",

    imageSrc: "/images/portfolio-paymentsops-current.jpg",

    githubLink: "https://github.com/keithgaines/PaymentsOps",

    liveSiteLink: "https://payments-operations-platform.vercel.app/",

    technologiesUsed:
      "Next.js, React, TypeScript, ASP.NET Core, PostgreSQL",

    problem:
      "Payments teams need a clear way to review transaction activity, find merchant context, and investigate operational issues.",

    solution:
      "Built dashboard views and API capabilities for merchants, transactions, and analytics, including transaction filtering, KPI reporting, and investigation workflows. The project demonstrates operational UI, backend API, and workflow design.",

    featured: true,
  },

  {
    title: "Photosnap Platform Modernization",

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
    title: "Galleria — Interactive Art Gallery Experience",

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
    <section className="projects">
      <div className="section-heading">
        <p className="section-eyebrow">Selected Projects</p>

        <h2>Work & Case Studies</h2>

        <p className="section-description">
          Projects spanning payment operations tooling, web platform
          modernization, and interactive frontend development.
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
