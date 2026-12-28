import { Link, Navigate, NavLink, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { asset, FOUNDER } from "../data";
import { Page } from "../components/Layout";
import { FadeIn, SplitLines } from "../components/motion";

const Tabs = () => (
  <div className="flex flex-wrap lg:flex-col gap-2 lg:items-start">
    {[
      ["Founder", "/people"],
      ["Key People", "/people/key-people"],
    ].map(([label, to]) => (
      <NavLink
        key={to}
        to={to}
        end
        data-testid={`people-tab-${label.toLowerCase().replace(" ", "-")}`}
        className={({ isActive }) =>
          "f-cafe uppercase text-[11px] tracking-[0.08em] px-3 sm:px-4 whitespace-nowrap min-h-[44px] lg:min-h-0 lg:py-[6px] inline-flex items-center rounded-[3px] shadow-[2px_2px_3px_rgba(0,0,0,.3)] transition-colors duration-300 " +
          (isActive ? "bg-[var(--pill-active)] text-white" : "bg-black text-white hover:bg-[#2b2b2b]")
        }
      >
        {label}
      </NavLink>
    ))}
    <Link
      to="/careers"
      data-testid="people-careers"
      className="f-cafe uppercase text-[11px] tracking-[0.08em] px-3 sm:px-4 whitespace-nowrap min-h-[44px] lg:min-h-0 lg:py-[6px] inline-flex items-center rounded-[3px] shadow-[2px_2px_3px_rgba(0,0,0,.3)] transition-colors duration-300 bg-black text-white hover:bg-[#2b2b2b]"
    >
      Careers
    </Link>
  </div>
);

const Founder = () => (
  <div
    data-testid="founder-section"
    className="lg:grid lg:grid-cols-[47%_1fr] lg:min-h-[calc(100vh-76px)]"
  >
    <div className="relative overflow-hidden h-[420px] sm:h-[560px] lg:h-auto bg-black">
      <motion.img
        src={asset("founder.jpg")}
        alt={`${FOUNDER.name}, ${FOUNDER.title}`}
        initial={{ scale: 1.12, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 w-full h-full object-cover object-[30%_center]"
      />
    </div>
    <div className="px-6 sm:px-10 lg:px-12 py-10 lg:py-4 lg:max-w-[560px]">
      <Tabs />
      <h1 className="mt-10 lg:mt-14 f-gothic font-bold text-xl">
        <SplitLines
          lines={[
            <>
              {FOUNDER.name}{" "}
              <span className="font-normal italic text-sm">{FOUNDER.quals}</span>
            </>,
          ]}
          delay={0.4}
        />
      </h1>
      <FadeIn delay={0.6} className="mt-2 font-bold text-sm">
        {FOUNDER.title}
      </FadeIn>
      <FadeIn delay={0.8} className="mt-8 space-y-4 text-[15px] leading-[1.6] text-black/85 sm:indent-10">
        <p>
          He completed his architectural studies at the School of Architecture and Planning,
          Chennai, and obtained his Master&rsquo;s in Town Planning from the same institution,
          winning a gold medal in both degrees.
        </p>
        <p>
          In December 1984 he established his firm, P. G. Sivakumaar &amp; Associates. His early
          practice focused on alternative techniques and frequent site visits. In the decades
          since, the practice has pioneered cost-effective, climate-responsive and sustainable
          design over a wide range of projects. A branch office opened in Thanjavur in 1987,
          followed by one in Chennai in 1992.
        </p>
      </FadeIn>
    </div>
  </div>
);

const Person = ({ img, name, quals, role, paras, delay }) => (
  <div className="grid md:grid-cols-[280px_1fr] gap-6 md:gap-8 items-start">
    <FadeIn delay={delay} className="bg-[#eaeaea] p-3 shadow-[6px_6px_10px_rgba(0,0,0,.25)] w-[280px] max-w-full">
      <img src={asset(img)} alt={name} className="w-full aspect-square object-cover grayscale" />
    </FadeIn>
    <FadeIn delay={delay + 0.15}>
      <h2 className="text-lg">
        <b>{name}</b> <span className="italic text-xs">{quals}</span>
      </h2>
      <p className="text-sm font-bold mt-1">{role}</p>
      <div className="mt-4 space-y-3 text-[15px] lg:text-sm leading-[1.6] text-black/85 sm:indent-8">
        {paras.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </FadeIn>
  </div>
);

const KeyPeople = () => (
  <div
    data-testid="key-people-section"
    className="px-6 sm:px-10 lg:px-12 pb-20 lg:grid lg:grid-cols-[150px_1fr] gap-10"
  >
    <div className="pt-4 lg:pt-2">
      <Tabs />
    </div>
    <div className="space-y-14 mt-10 lg:mt-0 max-w-[1050px]">
      <Person
        delay={0.2}
        img="ganesh.jpg"
        name="Ar. P. S. Ganesh"
        quals="B.Arch., M.Arch. (AA, London)"
        role="Project Architect, P. G. Sivakumaar & Associates, Chennai"
        paras={[
          "Ganesh graduated from the R.V. School of Architecture, Bangalore, in June 2010, after a six-month internship at the renowned firm Jaisim Fountainhead, Bangalore. He then worked for three years with the celebrated practitioner Ar. Sanjay Mohe at Mindspace Architects, Bangalore, on prestigious projects including a renovation on the Hindustan Unilever (HUL) campus, the CARE campus in Trichy and the Aurigene training centre.",
          "He completed his master’s in Sustainable Environmental Design at the Architectural Association School of Architecture, London, in May 2015. His dissertation on affordable housing design was displayed at the AA Project Exhibition 2015 and London Design Week.",
          "He then joined P. G. Sivakumaar & Associates, where he plays an active role throughout the design phases. One of his projects was published in Architectural Footprints Vol. 01 (2015), initiated by the Indian Institute of Architects, Tamil Nadu Chapter.",
          "He later initiated Greenviron, the practice’s sustainable design division, and is currently involved in several projects incorporating sustainable techniques.",
        ]}
      />
      <Person
        delay={0.45}
        img="varshini.jpg"
        name="Ar. Varshini Thondaiman"
        quals="B.Arch. (NIT Trichy)"
        role="Interior Designer & Architect, Greenviron Architects / Studio Twelve 34, Chennai"
        paras={[
          "Varshini is an integral part of the design team, bringing a refined design sensibility and a strong academic foundation to the practice.",
          "She holds a Bachelor of Architecture from the National Institute of Technology, Tiruchirappalli, graduating with distinction, and was awarded the Joseph Fernando Award for excellence in vernacular architecture.",
          "Her professional experience spans reputed architectural firms in Chennai, where she has been involved in design development, working drawings, and project coordination.",
        ]}
      />
    </div>
  </div>
);

export default function People() {
  const { sub } = useParams();
  if (sub && sub !== "key-people") return <Navigate to="/people" replace />;
  const isFounder = !sub;
  return (
    <Page testId="people-page">
      {isFounder ? <Founder /> : <KeyPeople />}
    </Page>
  );
}
