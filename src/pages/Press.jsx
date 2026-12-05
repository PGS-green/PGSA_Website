import { ArrowUpRight } from "lucide-react";
import { PRESS } from "../data";
import { Page } from "../components/Layout";
import { Reveal, SplitLines } from "../components/motion";
import { Newsletter } from "../components/forms";

export default function Press() {
  return (
    <Page testId="press-page">
      <section className="px-6 sm:px-10 lg:px-16 pt-6 pb-20">
        <h1 className="f-bodoni text-5xl lg:text-7xl">
          <SplitLines lines={["Press"]} delay={0.15} />
        </h1>
        <div className="mt-12 border-t border-black">
          {PRESS.map((p, i) => (
            <Reveal key={i} delay={0.08 * i}>
              <div
                data-testid={`press-item-${i}`}
                className="group grid sm:grid-cols-[120px_1fr_40px] gap-3 sm:gap-8 py-8 border-b border-black/20 transition-[padding] duration-500 hover:sm:pl-4"
              >
                <span className="f-cafe text-sm text-[var(--muted)]">{p.y}</span>
                <div>
                  <h2 className="f-bodoni text-3xl sm:text-4xl">{p.t}</h2>
                  <p className="mt-2 text-sm text-[var(--muted)] max-w-2xl">{p.d}</p>
                </div>
                <ArrowUpRight className="hidden sm:block transition-transform duration-500 group-hover:rotate-45" />
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-20">
          <Newsletter />
        </div>
      </section>
    </Page>
  );
}
