import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, Mail } from "lucide-react";
import { WhatsAppMark } from "./ContactActions";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero" id="top">
      <div className="hero-kicker">
        <span>Product engineer</span>
        <span>Lagos, Nigeria</span>
      </div>

      <motion.div
        className="hero-copy"
        initial={reduceMotion ? false : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1>
          <span className="hero-line">
            <span className="hero-word-group">Hello</span>
            <span className="hero-pill hero-pill-portrait"><img src="/paul-nwosu.png" alt="" /></span>
            <span className="hero-word-group">I’m Paul</span>
          </span>
          <span className="hero-line">
            <span className="hero-word-group">I build</span>
            <span className="hero-pill hero-pill-ai"><img src="/illustrations/ai-engineering.png" alt="" /></span>
            <span className="hero-word-group hero-intelligent">intelligent products.</span>
          </span>
        </h1>

        <p>Building full-stack products since 2019, now focused on AI engineering and machine learning.</p>

        <div className="hero-actions" aria-label="Contact Paul">
          <a className="hero-contact" href="#contact">
            Start a project
            <ArrowDownRight aria-hidden="true" />
          </a>
          <a className="hero-contact-icon" href="mailto:mvplabx@gmail.com" aria-label="Email MVP Lab X">
            <Mail aria-hidden="true" />
          </a>
          <a
            className="hero-contact-icon"
            href="https://wa.me/2348169400427"
            target="_blank"
            rel="noreferrer"
            aria-label="Message Paul on WhatsApp"
          >
            <WhatsAppMark />
          </a>
        </div>
      </motion.div>

      <div className="hero-footer">
        <div className="availability">
          <span aria-hidden="true" />
          Available for select AI and product work
        </div>
        <a href="#work" className="scroll-cue">
          Explore selected work
          <ArrowDownRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
