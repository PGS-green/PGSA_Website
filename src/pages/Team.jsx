import { motion } from "framer-motion";
import { asset, TEAM } from "../data";
import { Page } from "../components/Layout";
import { SplitLines } from "../components/motion";

export default function Team() {
  return (
    <Page testId="team-page">
      <section className="px-6 sm:px-10 lg:px-16 pb-20 pt-6">
        <h1 className="f-bodoni text-5xl lg:text-6xl">
          <SplitLines lines={["Team"]} delay={0.15} />
        </h1>
        <p className="mt-3 text-sm text-[var(--muted)] max-w-lg">
          Architects, interior designers, engineers and site staff across our Trichy and Chennai
          studios.
        </p>
        <div
          data-testid="team-grid"
          className="mt-10 grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-7 gap-x-6 gap-y-8 lg:gap-x-8"
        >
          {TEAM.map((m, i) => (
            <motion.div
              key={m.img}
              data-testid={`team-member-${i}`}
              className="group text-center"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + 0.03 * i, duration: 0.6 }}
            >
              <div className="overflow-hidden bg-[#eaeaea] transition-transform duration-500 group-hover:-translate-y-1.5">
                <img
                  src={asset(`team/${m.img}`)}
                  alt={m.n}
                  loading="lazy"
                  className="w-full aspect-[3/4] object-cover object-top grayscale transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                />
              </div>
              <p className="mt-2 f-cafe text-[12px] leading-tight">{m.n}</p>
              <p className="f-cafe text-[11px] text-[var(--muted)] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {m.r}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </Page>
  );
}
