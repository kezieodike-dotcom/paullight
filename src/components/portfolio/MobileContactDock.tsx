import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { Mail } from "lucide-react";
import { WhatsAppMark } from "./ContactActions";
import { shouldShowMobileContact } from "./mobileContactVisibility";

export function MobileContactDock() {
  const { scrollY } = useScroll();
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const nextVisible = shouldShowMobileContact(latest);
    setVisible((current) => current === nextVisible ? current : nextVisible);
  });

  return (
    <AnimatePresence>
      {visible ? (
        <motion.aside
          className="mobile-contact-dock"
          aria-label="Quick contact"
          initial={reduceMotion ? false : { opacity: 0, y: 90 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: 90 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <a className="mobile-contact-main" href="mailto:mvplabx@gmail.com">
            <Mail aria-hidden="true" />
            <span>Email</span>
          </a>
          <a
            className="mobile-contact-main mobile-contact-whatsapp"
            href="https://wa.me/2348169400427"
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppMark />
            <span>WhatsApp</span>
          </a>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
