import { Reveal } from "./Reveal";

const disciplines = [
  {
    number: "01",
    title: "Product engineering",
    detail: "Full-stack systems, technical architecture, APIs, web platforms, and mobile products built to survive real-world use.",
  },
  {
    number: "02",
    title: "Technical leadership",
    detail: "Turning ambitious product direction into clear engineering decisions, focused teams, and dependable delivery.",
  },
  {
    number: "03",
    title: "AI and machine learning",
    detail: "A growing focus on human data, intelligent product experiences, AI infrastructure, and applied machine learning.",
  },
];

export function Experience() {
  return (
    <section className="dark-section experience" id="experience">
      <Reveal className="experience-intro">
        <span className="eyebrow">03 / Experience</span>
        <div className="experience-number">8</div>
        <h2>calendar years of building software products.</h2>
        <p>
          Since 2019, I have moved through developer, full-stack, technical lead, and CTO roles. The next chapter is deeper work in AI engineering and machine learning.
        </p>
      </Reveal>

      <div className="discipline-list">
        {disciplines.map((discipline) => (
          <Reveal className="discipline" key={discipline.number}>
            <span>{discipline.number}</span>
            <h3>{discipline.title}</h3>
            <p>{discipline.detail}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="ai-illustration">
        <img src="/illustrations/ai-engineering.png" alt="Retro technical collage of a human hand, circuits, and machine intelligence" loading="lazy" />
        <div>
          <span className="eyebrow">Current direction</span>
          <p>Human-centred AI systems that are useful, legible, and built with strong product judgment.</p>
        </div>
      </Reveal>
    </section>
  );
}
