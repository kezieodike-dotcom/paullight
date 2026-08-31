import { Reveal } from "./Reveal";

const privateWork = [
  {
    label: "Protected systems",
    title: "Some of the strongest work stays behind the curtain.",
    copy: "I have contributed to confidential financial, operational, and internal products that cannot be shown publicly. The work still shapes how I approach security, reliability, and trust.",
    image: "/illustrations/nda-systems.jpg",
    alt: "Retro collage of redacted technical plans and protected systems",
  },
  {
    label: "Mobile products",
    title: "Software that travels with the people using it.",
    copy: "My product work also spans mobile applications, connected services, and customer experiences designed for small screens and real conditions.",
    image: "/illustrations/mobile-products.jpg",
    alt: "Retro collage of connected phones and mobile product signals",
  },
];

export function PrivateWork() {
  return (
    <section className="dark-section private-work">
      {privateWork.map((item, index) => (
        <article key={item.label}>
          <Reveal className="private-copy">
            <span className="eyebrow">0{index + 4} / {item.label}</span>
            <h2>{item.title}</h2>
            <p>{item.copy}</p>
          </Reveal>
          <Reveal className="private-media" delay={0.08}>
            <img src={item.image} alt={item.alt} loading="lazy" />
          </Reveal>
        </article>
      ))}
    </section>
  );
}
