import { motion } from "framer-motion";
import { EASE } from "../data";

/* Masked line-by-line reveal used for every large heading. */
export const SplitLines = ({ lines, className = "", delay = 0, stagger = 0.12, lineClass = "" }) => (
  <span className={className}>
    {lines.map((line, i) => (
      <span key={i} className="block overflow-hidden pb-[0.08em]">
        <motion.span
          className={`block ${lineClass}`}
          initial={{ y: "110%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 1.1, ease: EASE, delay: delay + i * stagger }}
        >
          {line}
        </motion.span>
      </span>
    ))}
  </span>
);

/* Fades in on mount. */
export const FadeIn = ({ children, delay = 0, y = 18, className = "", as = "div" }) => {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
};

/* Fades in when scrolled into view. */
export const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.9, ease: EASE, delay }}
  >
    {children}
  </motion.div>
);

export const Marquee = ({ items, testId }) => (
  <div data-testid={testId} className="overflow-hidden border-y border-black/10 py-5 select-none">
    <div className="marquee-track">
      {[...items, ...items, ...items, ...items].map((item, i) => (
        <span key={i} className="f-bodoni text-3xl sm:text-5xl px-8 whitespace-nowrap text-black/80">
          {item} <span className="text-black/30 px-4">/</span>
        </span>
      ))}
    </div>
  </div>
);
