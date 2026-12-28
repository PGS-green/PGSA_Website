import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { asset, EASE, WORKS } from "../data";
import { Page } from "../components/Layout";
import { Marquee, SplitLines } from "../components/motion";
import { lockScroll } from "../lib/scroll";

const ProjectViewer = ({ work, onClose }) => {
  const [shot, setShot] = useState(0);
  const panel = useRef(null);
  const closeBtn = useRef(null);
  const many = work.images > 1;
  const step = useCallback(
    (by) => setShot((s) => (s + by + work.images) % work.images),
    [work.images]
  );

  useEffect(() => {
    const opener = document.activeElement;
    const unlock = lockScroll();
    closeBtn.current?.focus({ preventScroll: true });
    return () => {
      unlock();
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (many && e.key === "ArrowRight") step(1);
      if (many && e.key === "ArrowLeft") step(-1);
      if (e.key !== "Tab") return;
      const items = panel.current.querySelectorAll("button");
      const edge = e.shiftKey ? items[0] : items[items.length - 1];
      if (document.activeElement === edge) {
        e.preventDefault();
        (e.shiftKey ? items[items.length - 1] : items[0]).focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [many, onClose, step]);

  const arrow =
    "w-11 h-11 grid place-items-center text-white border border-white/40 rounded-full hover:bg-white hover:text-black transition-colors";

  return (
    <motion.div
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-title"
      data-testid="works-lightbox"
      data-lenis-prevent
      className="fixed inset-0 z-[90] bg-black text-white overflow-y-auto overscroll-contain"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <button
        ref={closeBtn}
        type="button"
        data-testid="lightbox-close"
        aria-label="Close project"
        onClick={onClose}
        className="fixed top-3 right-3 sm:top-5 sm:right-5 z-10 w-11 h-11 grid place-items-center bg-black/70 rounded-full"
      >
        <X />
      </button>

      <div className="min-h-full grid lg:grid-cols-[1fr_360px] gap-8 lg:gap-12 content-start lg:content-center lg:items-center px-5 sm:px-10 pt-20 pb-12 lg:py-16 max-w-[1500px] mx-auto">
        <div>
          <div className="relative w-full aspect-[3/2] lg:max-h-[72vh]">
            <AnimatePresence initial={false}>
              <motion.img
                key={shot}
                src={asset(`works/${work.id}/${shot + 1}.jpg`)}
                alt={`${work.t}, view ${shot + 1} of ${work.images}`}
                className="absolute inset-0 w-full h-full object-contain"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              />
            </AnimatePresence>
          </div>
          {many && (
            <div className="mt-4 flex items-center justify-center gap-5">
              <button type="button" data-testid="lightbox-prev" aria-label="Previous image" onClick={() => step(-1)} className={arrow}>
                <ChevronLeft size={18} />
              </button>
              <span data-testid="lightbox-count" aria-live="polite" className="f-cafe text-sm text-zinc-400 tabular-nums">
                {shot + 1} / {work.images}
              </span>
              <button type="button" data-testid="lightbox-next" aria-label="Next image" onClick={() => step(1)} className={arrow}>
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>

        <div>
          <h2 id="project-title" className="f-bodoni text-3xl lg:text-4xl leading-tight">
            {work.t}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-zinc-300">{work.d}</p>
          <dl className="mt-6 border-t border-white/20 text-sm">
            {work.facts.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[110px_1fr] gap-4 py-3 border-b border-white/20">
                <dt className="text-zinc-400">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {work.render && <p className="mt-4 text-xs text-zinc-400">Images are design renders.</p>}
        </div>
      </div>
    </motion.div>
  );
};

export default function Works() {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <Page testId="works-page">
      <section className="px-6 sm:px-10 lg:px-16 pt-6 pb-16">
        <h1 className="f-bodoni text-5xl lg:text-6xl">
          <SplitLines lines={["Our Works"]} delay={0.15} />
        </h1>
        <div
          data-testid="works-grid"
          className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12"
        >
          {WORKS.map((w, i) => (
            <motion.button
              key={w.id}
              type="button"
              aria-haspopup="dialog"
              data-testid={`work-card-${i}`}
              onClick={() => setOpen(w)}
              className="group text-left flex flex-col justify-start"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 + 0.1 * i, ease: EASE }}
            >
              <span className="block w-full overflow-hidden aspect-[3/2] bg-[#eee]">
                <img
                  src={asset(`works/${w.id}/cover.jpg`)}
                  alt=""
                  className="w-full h-full object-cover grayscale transition-[filter,transform] duration-700 ease-out group-hover:grayscale-0 group-focus-visible:grayscale-0 group-hover:scale-[1.04]"
                />
              </span>
              <span className="block mt-4 f-bodoni text-2xl leading-tight">{w.t}</span>
              <span className="block mt-1 f-cafe text-sm text-[var(--muted)]">
                {w.c} &middot; {w.k}
              </span>
              <span className="block mt-2 text-[15px] leading-relaxed text-[var(--muted)]">{w.d}</span>
              <span className="block mt-3 text-sm underline underline-offset-4">View project</span>
            </motion.button>
          ))}
        </div>
      </section>

      <Marquee testId="works-marquee" items={WORKS.map((w) => `${w.t}, ${w.c}`)} />

      <div className="h-16" />

      {createPortal(
        <AnimatePresence>
          {open && <ProjectViewer key={open.id} work={open} onClose={close} />}
        </AnimatePresence>,
        document.body
      )}
    </Page>
  );
}
