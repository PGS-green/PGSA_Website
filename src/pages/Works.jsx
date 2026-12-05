import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { asset, WORKS } from "../data";
import { Page } from "../components/Layout";
import { Marquee } from "../components/motion";

const Lightbox = ({ idx, setIdx }) => {
  const total = WORKS.length;
  const work = WORKS[idx];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") setIdx((idx + 1) % total);
      if (e.key === "ArrowLeft") setIdx((idx - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [idx, total, setIdx]);

  return (
    <motion.div
      data-testid="works-lightbox"
      className="fixed inset-0 z-[80] bg-black/95 flex flex-col items-center justify-center p-4 sm:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <button
        data-testid="lightbox-close"
        aria-label="Close"
        onClick={() => setIdx(null)}
        className="absolute top-5 right-5 text-white p-2"
      >
        <X />
      </button>
      <div className="relative w-full max-w-5xl aspect-[3/2]">
        <AnimatePresence>
          <motion.img
            key={idx}
            src={asset(work.img)}
            alt={work.t}
            className="absolute inset-0 w-full h-full object-contain"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
        </AnimatePresence>
      </div>
      <p className="text-white mt-5 f-cafe text-center">
        {work.t} &middot; <span className="text-zinc-400">{work.c}</span>
      </p>
      <div className="flex gap-4 mt-4">
        <button
          data-testid="lightbox-prev"
          aria-label="Previous"
          onClick={() => setIdx((idx - 1 + total) % total)}
          className="text-white border border-white/40 rounded-full p-2.5 hover:bg-white hover:text-black transition-colors"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          data-testid="lightbox-next"
          aria-label="Next"
          onClick={() => setIdx((idx + 1) % total)}
          className="text-white border border-white/40 rounded-full p-2.5 hover:bg-white hover:text-black transition-colors"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </motion.div>
  );
};

export default function Works() {
  const [idx, setIdx] = useState(null);

  return (
    <Page testId="works-page">
      <section className="px-6 sm:px-10 lg:px-16 pt-6 pb-16">
        <div
          data-testid="works-grid"
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10"
        >
          {WORKS.map((w, i) => (
            <motion.button
              key={w.img}
              data-testid={`work-card-${i}`}
              onClick={() => setIdx(i)}
              className="group text-left"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 + 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="overflow-hidden aspect-[3/2] bg-[#eee] [clip-path:inset(0)]">
                <img
                  src={asset(w.img)}
                  alt={w.t}
                  className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
                />
              </div>
              <div className="mt-3 flex justify-between items-start gap-4">
                <p className="f-cafe text-[15px] leading-snug">
                  {w.t}
                  <br />
                  <span className="text-[var(--muted)]">{w.c}</span>
                </p>
                <span className="f-cafe text-[11px] uppercase tracking-[0.2em] text-[var(--muted)] pt-1 shrink-0">
                  {w.k}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      <Marquee testId="works-marquee" items={WORKS.map((w) => `${w.t.split(",")[0]} — ${w.c}`)} />

      <div className="h-16" />

      <AnimatePresence>{idx !== null && <Lightbox idx={idx} setIdx={setIdx} />}</AnimatePresence>
    </Page>
  );
}
