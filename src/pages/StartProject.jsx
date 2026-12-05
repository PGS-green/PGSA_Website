import { asset, CALL_HREF, CONTACT, PROCESS_STEPS } from "../data";
import { Page } from "../components/Layout";
import { FadeIn, SplitLines } from "../components/motion";
import { LeadForm } from "../components/forms";

export default function StartProject() {
  return (
    <Page testId="start-project-page" footer={false}>
      <section className="px-6 sm:px-10 lg:px-16 pt-6 pb-20 grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20">
        <div>
          <p className="f-cafe uppercase tracking-[0.3em] text-xs text-[var(--muted)]">
            Start a project
          </p>
          <h1 className="f-bodoni text-5xl sm:text-6xl lg:text-7xl leading-[1.02] mt-3">
            <SplitLines lines={["Tell us what", "you want to build."]} delay={0.15} />
          </h1>
          <FadeIn delay={0.5} className="mt-6 text-sm leading-relaxed text-[var(--muted)] max-w-md">
            Homes, hospitals, hotels, institutions and interiors across Tamil Nadu, Andhra Pradesh
            and Karnataka. Share a few details and our studio will get back to you.
          </FadeIn>
          <FadeIn delay={0.65} className="mt-8 space-y-3">
            {PROCESS_STEPS.map((step, i) => (
              <div key={step} className="flex items-center gap-4 border-b border-black/10 pb-3">
                <span className="f-cafe text-xs text-[var(--muted)]">0{i + 1}</span>
                <span className="f-bodoni text-2xl">{step}</span>
              </div>
            ))}
          </FadeIn>
          <FadeIn delay={0.8} className="mt-8 text-sm">
            Prefer to talk?{" "}
            <a data-testid="start-project-call" href={CALL_HREF} className="underline underline-offset-4">
              {CONTACT.phone}
            </a>
          </FadeIn>
        </div>

        <FadeIn delay={0.4}>
          <div className="relative overflow-hidden h-[200px] mb-10 bg-[var(--mist)]">
            <img
              src={asset("work-madhavan.jpg")}
              alt="Dr Inbanesan Residence, Thiruvannamalai"
              className="w-full h-full object-cover"
            />
          </div>
          <LeadForm kind="project" testId="project-form" />
        </FadeIn>
      </section>
    </Page>
  );
}
