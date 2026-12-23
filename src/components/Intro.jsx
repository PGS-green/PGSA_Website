import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { asset, FOUNDER, QUOTE_LINES } from "../data";
import { SplitLines } from "./motion";

const Opening = ({ onNext }) => (
  <motion.div
    key="opening"
    data-testid="intro-opening"
    onClick={onNext}
    className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center cursor-pointer px-8"
    initial={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 1 }}
  >
    <motion.img
      src={asset("logo-opening.png")}
      alt="PGSA"
      className="w-[78vw] max-w-[690px]"
      initial={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
    />
    <motion.img
      src={asset("tagline.png")}
      alt="Architecture | Interior Design"
      className="w-[62vw] max-w-[560px] mt-4 sm:mt-6"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, delay: 1.1 }}
    />
    <motion.div
      className="absolute bottom-[8%] flex flex-col items-center text-white f-cafe"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 2.2 }}
    >
      <span data-testid="intro-click-to-continue" className="text-sm tracking-wide">
        Click to continue&hellip;
      </span>
      <svg
        className="blink mt-2"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        stroke="white"
        strokeWidth="1.2"
      >
        <rect x="1" y="1" width="18" height="18" />
        <path d="M5 6 L10 14 L15 6" />
      </svg>
    </motion.div>
  </motion.div>
);

const Quote = ({ onDone }) => {
  useEffect(() => {
    const t = setTimeout(onDone, 6500);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      key="quote"
      data-testid="intro-quote"
      onClick={onDone}
      className="fixed inset-0 z-[100] bg-[var(--slate)] overflow-hidden cursor-pointer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2 }}
    >
      <motion.img
        src={asset("quote-portrait.webp")}
        alt={FOUNDER.name}
        className="absolute bottom-0 left-0 h-[62%] sm:h-[92%] w-auto max-w-none"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      />
      <div className="absolute right-[6%] top-[8%] sm:top-[11%] left-[8%] sm:left-auto text-white">
        <SplitLines
          lines={QUOTE_LINES}
          delay={1}
          stagger={0.18}
          className="f-bodoni text-[28px] leading-[1.15] sm:text-5xl lg:text-[64px] lg:leading-[1.12]"
        />
        <motion.p
          className="f-bodoni text-2xl sm:text-3xl lg:text-4xl text-right mt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.4 }}
        >
          &ndash; {FOUNDER.name}
        </motion.p>
      </div>
    </motion.div>
  );
};

export default function Intro({ onFinish }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step === 2) onFinish();
  }, [step, onFinish]);

  return (
    <AnimatePresence>
      {step === 0 && <Opening onNext={() => setStep(1)} />}
      {step === 1 && <Quote onDone={() => setStep(2)} />}
    </AnimatePresence>
  );
}
