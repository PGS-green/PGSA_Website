import { ABOUT_PARAS, SERVICES, STATS, TESTIMONIALS } from "../data";
import { CTAs, Page } from "../components/Layout";
import { FadeIn, Marquee, Reveal, SplitLines } from "../components/motion";
import { Newsletter } from "../components/forms";

export const ServicesSection = () => (
  <section
    data-testid="services-section"
    className="px-6 sm:px-10 lg:px-24 py-20 lg:py-28 bg-white"
  >
    <Reveal>
      <p className="f-cafe uppercase tracking-[0.3em] text-xs text-[var(--muted)]">Services</p>
      <h2 className="f-bodoni text-4xl sm:text-5xl mt-3">What we design</h2>
    </Reveal>
    <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 border-t border-black/15">
      {SERVICES.map((s, i) => (
        <Reveal
          key={s.n}
          delay={0.08 * i}
          className="group border-b sm:border-r border-black/15 p-6 lg:p-8 min-h-[230px] transition-colors duration-500 hover:bg-black hover:text-white"
        >
          <div data-testid={`service-${s.n}`}>
            <span className="f-cafe text-xs tracking-[0.2em] text-[var(--muted)] group-hover:text-zinc-400">
              {s.n}
            </span>
            <h3 className="f-bodoni text-3xl mt-8">{s.t}</h3>
            <p className="text-sm leading-relaxed mt-3 text-[var(--muted)] group-hover:text-zinc-300">
              {s.d}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);

export const TestimonialsSection = () => (
  <section
    data-testid="testimonials-section"
    className="px-6 sm:px-10 lg:px-24 py-20 lg:py-28 bg-[var(--stone)]"
  >
    <Reveal>
      <p className="f-cafe uppercase tracking-[0.3em] text-xs text-[var(--muted)]">Testimonials</p>
      <h2 className="f-bodoni text-4xl sm:text-5xl mt-3">In our clients&rsquo; words</h2>
    </Reveal>
    <div className="mt-12 grid lg:grid-cols-3 gap-6">
      {TESTIMONIALS.map((t, i) => (
        <Reveal
          key={i}
          delay={0.1 * i}
          className="bg-white p-8 flex flex-col justify-between min-h-[240px]"
        >
          <p className="f-bodoni text-2xl leading-snug">&ldquo;{t.q}&rdquo;</p>
          <p className="mt-6 f-cafe text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            {t.a} &middot; {t.r}
          </p>
        </Reveal>
      ))}
    </div>
  </section>
);

export default function About() {
  return (
    <Page testId="about-page" bg="bg-[var(--stone)]">
      <section className="px-6 sm:px-10 lg:px-0 pt-10 lg:pt-6 pb-20 lg:max-w-[880px] lg:mx-auto">
        <h1 data-testid="about-heading" className="f-bodoni text-5xl lg:text-6xl text-center">
          <SplitLines lines={["About us"]} delay={0.15} />
        </h1>
        <div className="mt-8 space-y-5">
          {ABOUT_PARAS.map((p, i) => (
            <FadeIn
              key={i}
              delay={0.35 + 0.12 * i}
              className="text-[15px] lg:text-base leading-[1.65] text-black/85 indent-10 text-justify"
            >
              {p}
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={1} className="mt-12 grid grid-cols-3 border-t border-black/20 pt-8">
          {STATS.map((s) => (
            <div key={s.s} data-testid={`stat-${s.v}`}>
              <p className="f-bodoni text-4xl sm:text-5xl">{s.v}</p>
              <p className="f-cafe text-xs uppercase tracking-[0.18em] text-[var(--muted)] mt-1">
                {s.s}
              </p>
            </div>
          ))}
        </FadeIn>
        <FadeIn delay={1.1} className="mt-10">
          <CTAs />
        </FadeIn>
      </section>

      <div className="bg-white">
        <Marquee
          testId="about-marquee"
          items={[
            "Residential",
            "Healthcare",
            "Commercial",
            "Education",
            "Hospitality",
            "Interiors",
          ]}
        />
      </div>

      <ServicesSection />
      <TestimonialsSection />

      <section className="px-6 sm:px-10 lg:px-24 py-20 bg-white">
        <Newsletter />
      </section>
    </Page>
  );
}
