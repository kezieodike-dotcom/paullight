import { ArrowUpRight, Mail } from "lucide-react";
import { WhatsAppMark } from "./ContactActions";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section className="contact" id="contact">
      <Reveal>
        <span className="eyebrow">06 / Let’s talk</span>
        <h2>Have a hard product problem?</h2>
        <p>I’m open to thoughtful collaborations across AI, product engineering, and technical leadership.</p>
      </Reveal>

      <a className="contact-email" href="mailto:mvplabx@gmail.com">
        <Mail aria-hidden="true" />
        <span>mvplabx@gmail.com</span>
        <ArrowUpRight aria-hidden="true" />
      </a>

      <div className="contact-links">
        <a href="https://wa.me/2348169400427" target="_blank" rel="noreferrer">
          <WhatsAppMark /> WhatsApp <ArrowUpRight aria-hidden="true" />
        </a>
        <a href="https://www.linkedin.com/in/paul-light-/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight aria-hidden="true" /></a>
        <a href="https://github.com/kezieodike-dotcom" target="_blank" rel="noreferrer">GitHub <ArrowUpRight aria-hidden="true" /></a>
      </div>
    </section>
  );
}
