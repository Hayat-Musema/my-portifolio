import Image from "next/image";
import { ArrowUpRight, ExternalLink, GitBranch } from "lucide-react";

function ProjectVisual({ image, imageAlt }) {
  return (
    <div className="project-visual">
      <Image
        className="project-screenshot"
        src={image}
        alt={imageAlt}
        fill
        sizes="(max-width: 700px) 90vw, (max-width: 1399px) 45vw, 560px"
      />
    </div>
  );
}

export default function ProjectCard({ project }) {
  const primaryUrl = project.demoUrl || project.githubUrl;
  const primaryAction = project.demoUrl ? "live demo" : "GitHub repository";

  return (
    <article className="project-card">
      <ProjectVisual image={project.image} imageAlt={project.imageAlt} />
      <div className="project-card-content">
        <div className="project-card-heading">
          <div>
            <p className="card-kicker">{project.category}</p>
            <h3>{project.name}</h3>
          </div>
          <a
            className="project-action"
            href={primaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.name} ${primaryAction}`}
            title={`Open ${primaryAction}`}
          >
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
        <p className="project-description">{project.description}</p>
        <div className="project-tags">
          {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
        <div className="project-links" aria-label={`${project.name} links`}>
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            <GitBranch size={12} aria-hidden="true" /> GitHub
          </a>
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={12} aria-hidden="true" /> Live demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
