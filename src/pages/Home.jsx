import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { asset } from "../data";
import { CTAs, Header } from "../components/Layout";
import ImageRows from "../components/ImageRows";
import { FadeIn, SplitLines } from "../components/motion";

export const WhatWeDo = () => (
  <FadeIn
    delay={1.1}
    y={40}
    className="bg-white lg:shadow-[0_-10px_40px_rgba(0,0,0,.04)] px-6 sm:px-8 lg:px-10 py-7 lg:py-8 grid lg:grid-cols-[1fr_1.4fr] gap-4 lg:gap-10 items-start"
  >
    <div data-testid="home-what-we-do">
      <p className="f-cafe uppercase tracking-[0.3em] text-[11px] text-[var(--muted)]">
        What we do
      </p>
      <p className="f-bodoni text-3xl lg:text-[34px] leading-tight mt-2">
        Buildings that
        <br className="hidden lg:block" /> age well
      </p>
    </div>
    <p className="text-sm leading-relaxed text-[var(--muted)] lg:pt-6">
      Architecture, interiors and planning for clients across Tamil Nadu. We design buildings around
      how people actually use them, detail them to be built and make them to last.
    </p>
  </FadeIn>
);

export default function Home() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 18 });
  const sy = useSpring(my, { stiffness: 40, damping: 18 });
  const x = useTransform(sx, (v) => v * -18);
  const y = useTransform(sy, (v) => v * -10);
  const rotateY = useTransform(sx, (v) => v * 2);

  const INTRO =
    "A Tamil Nadu architecture practice since 1984: residences, hospitals, institutions and interiors shaped by climate, context and everyday life.";

  return (
    <div data-testid="home-page" className="bg-[var(--mist)]">
      <Header bg="bg-[var(--mist)]" />
      <div
        onMouseMove={(e) => {
          mx.set(e.clientX / window.innerWidth - 0.5);
          my.set(e.clientY / window.innerHeight - 0.5);
        }}
        className="relative lg:-mt-[76px] lg:h-[100dvh] lg:overflow-hidden"
      >
        <div className="hidden lg:block absolute inset-0 [perspective:1400px]">
          <motion.img
            src={asset("home-hero.jpg")}
            alt="Illustration of a PGSA-designed building with vertical fins and rooftop gardens"
            data-testid="home-hero-image"
            style={{ x, y, rotateY }}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 bottom-0 w-[104%] h-[94%] object-cover object-left-bottom"
          />
        </div>

        <div className="hidden lg:block absolute left-[30%] right-[30%] top-[max(12%,100px)] text-center z-10">
          <h1
            data-testid="home-heading"
            className="f-bodoni text-6xl xl:text-[84px] leading-[1.02] text-black"
          >
            <SplitLines
              lines={["Architecture that", "endures."]}
              delay={0.3}
              stagger={0.16}
              lineClass="whitespace-nowrap"
            />
          </h1>
          <FadeIn
            delay={0.9}
            className="mt-6 text-[13px] leading-relaxed text-[var(--muted)] max-w-[330px] mx-auto"
          >
            {INTRO}
          </FadeIn>
          <FadeIn delay={1.2} className="mt-7">
            <CTAs className="justify-center" />
          </FadeIn>
        </div>

        <div className="hidden lg:block absolute bottom-0 left-[18.5%] right-[18%] h-[25%] z-10 bg-white [&>div]:h-full">
          <WhatWeDo />
        </div>

        <div className="lg:hidden pt-10">
          <div className="px-6 sm:px-10">
            <h1 className="f-bodoni text-[min(42px,11.4vw)] sm:text-6xl leading-[1.05]">
              <SplitLines lines={["Architecture that", "endures."]} delay={0.2} />
            </h1>
            <FadeIn delay={0.6} className="mt-5 text-sm leading-relaxed text-[var(--muted)] max-w-md">
              {INTRO}
            </FadeIn>
            <FadeIn delay={0.8} className="mt-6">
              <CTAs />
            </FadeIn>
          </div>
          <FadeIn delay={0.5} className="mt-8 h-[250px] sm:h-[380px] overflow-hidden relative">
            <img
              src={asset("home-hero.jpg")}
              alt="PGSA building illustration"
              className="absolute left-0 top-0 h-[334px] sm:h-[507px] w-auto max-w-none"
            />
          </FadeIn>
          <WhatWeDo />
        </div>
      </div>

      <ImageRows />
    </div>
  );
}
