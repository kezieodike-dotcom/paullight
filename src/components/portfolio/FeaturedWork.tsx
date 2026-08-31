import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, LockKeyhole } from "lucide-react";
import { featuredProjects, type Project } from "../../data/projects";
import { Reveal } from "./Reveal";

function ProjectMedia({ project, index }: { project: Project; index: number }) {
  const reduceMotion = useReducedMotion();
  const image = (
    <motion.figure
      className="featured-media"
      initial={reduceMotion ? false : { clipPath: "inset(12% 0 0 0)" }}
      whileInView={reduceMotion ? undefined : { clipPath: "inset(0% 0 0 0)" }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.img
        src={project.image}
        alt={project.imageAlt}
        loading={index < 2 ? "eager" : "lazy"}
        whileHover={reduceMotion ? undefined : { scale: 1.018 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.figure>
  );

  return project.url ? (
    <a href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}>
      {image}
    </a>
  ) : image;
}

export function FeaturedWork() {
  return (
    <section className="dark-section featured-work" id="work">
      <div className="section-heading">
        <Reveal>
          <span className="eyebrow">01 / Selected work</span>
          <h2>Built across AI, fintech, health, and community.</h2>
        </Reveal>
        <p>Six projects that show how I think, lead, and ship.</p>
      </div>

      <div className="featured-list">
        {featuredProjects.map((project, index) => (
          <article className={`featured-project featured-project-${(index % 3) + 1}`} key={project.slug}>
            <ProjectMedia project={project} index={index} />
            <Reveal className="featured-info">
              <div className="project-index">0{index + 1}</div>
              <div className="project-copy">
                <div className="project-meta"><span>{project.category}</span><span>{project.role}</span></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <ul aria-label={`${project.name} capabilities`}>
                  {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </div>
              <div className="project-action" aria-hidden="true">
                {project.url ? <ArrowUpRight /> : <LockKeyhole />}
              </div>
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  );
}
