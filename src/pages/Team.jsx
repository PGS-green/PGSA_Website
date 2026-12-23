import { asset, TEAMS } from "../data";
import { Page } from "../components/Layout";
import { Reveal, SplitLines } from "../components/motion";

const Member = ({ img, n, r }) => (
  <li className="group text-center">
    <div className="overflow-hidden bg-[#eaeaea] transition-transform duration-500 group-hover:-translate-y-1.5">
      <img
        src={asset(`team/${img}`)}
        alt={n}
        loading="lazy"
        width="640"
        height="853"
        className="w-full h-auto aspect-[3/4] object-cover object-top grayscale transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
      />
    </div>
    <p className="mt-2.5 f-cafe text-sm leading-tight">{n}</p>
    <p className="mt-0.5 f-cafe text-xs text-[var(--muted)]">{r}</p>
  </li>
);

export default function Team() {
  return (
    <Page testId="team-page">
      <section className="px-6 sm:px-10 lg:px-16 pb-20 pt-6">
        <h1 className="f-bodoni text-5xl lg:text-6xl">
          <SplitLines lines={["Team"]} delay={0.15} />
        </h1>
        <p className="mt-3 text-sm text-[var(--muted)] max-w-lg">
          The architects, engineers and studio staff in our Chennai and Trichy offices.
        </p>
        {TEAMS.map(({ office, members }) => (
          <section
            key={office}
            aria-labelledby={`team-${office}`}
            data-testid={`team-${office.toLowerCase()}`}
            className="mt-12 lg:mt-16"
          >
            <Reveal>
              <h2
                id={`team-${office}`}
                className="f-bodoni text-3xl lg:text-4xl border-t border-black/20 pt-5"
              >
                {office} Office
              </h2>
              <ul className="mt-7 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-x-5 gap-y-8 lg:gap-x-8">
                {members.map((m) => (
                  <Member key={m.img} {...m} />
                ))}
              </ul>
            </Reveal>
          </section>
        ))}
      </section>
    </Page>
  );
}
