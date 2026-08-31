import { ArrowUpRight, LockKeyhole } from "lucide-react";
import { archiveProjects } from "../../data/projects";
import { Reveal } from "./Reveal";

export function ProjectArchive() {
  return (
    <section className="dark-section archive" id="archive">
      <div className="archive-heading">
        <span className="eyebrow">02 / Project archive</span>
        <h2>More products, more systems, more learning.</h2>
        <p>A wider selection built as developer, full-stack engineer, technical lead, and CTO.</p>
      </div>

      <div className="archive-grid">
        {archiveProjects.map((project, index) => {
          const content = (
            <>
              <figure className="archive-media">
                <img src={project.image} alt={project.imageAlt} loading="lazy" />
                <span>{String(index + 7).padStart(2, "0")}</span>
              </figure>
              <div className="archive-copy">
                <div><span>{project.category}</span><span>{project.role}</span></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <span className="archive-link">
                  {project.url ? "View live project" : "Private project"}
                  {project.url ? <ArrowUpRight aria-hidden="true" /> : <LockKeyhole aria-hidden="true" />}
                </span>
              </div>
            </>
          );

          return (
            <Reveal className="archive-item" key={project.slug} delay={(index % 2) * 0.08}>
              {project.url ? (
                <a href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}>{content}</a>
              ) : <div>{content}</div>}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
