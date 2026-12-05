import { Navigate, NavLink, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { asset } from "../data";
import { Page } from "../components/Layout";
import { FadeIn, SplitLines } from "../components/motion";

const Tabs = () => (
  <div className="flex lg:flex-col gap-2 lg:items-start">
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
          "f-cafe uppercase text-[11px] tracking-[0.08em] px-4 py-[6px] rounded-[3px] shadow-[2px_2px_3px_rgba(0,0,0,.3)] transition-colors duration-300 " +
          (isActive ? "bg-[var(--pill-active)] text-white" : "bg-black text-white hover:bg-[#2b2b2b]")
        }
      >
        {label}
      </NavLink>
    ))}
  </div>
);

const Founder = () => (
  <div
    data-testid="founder-section"
    className="lg:grid lg:grid-cols-[47%_1fr] lg:min-h-[calc(100vh-90px)]"
  >
    <div className="relative lg:-mt-[90px] overflow-hidden h-[420px] sm:h-[560px] lg:h-auto bg-black">
      <motion.img
        src={asset("founder.jpg")}
        alt="Ar. P.G. Sivakumar, Principal Architect and Founder"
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
              Ar&nbsp; P.G.Sivakumar{" "}
              <span className="font-normal italic text-sm">B.Arch.,M.T.P.,</span>
            </>,
          ]}
          delay={0.4}
        />
      </h1>
      <FadeIn delay={0.6} className="mt-5 font-bold text-sm uppercase">
        Principal Architect,
        <br />
        <span className="normal-case">Founder</span>
      </FadeIn>
      <FadeIn delay={0.8} className="mt-8 space-y-4 text-[15px] leading-[1.6] text-black/85 indent-10">
        <p>
          He completed his architectural studies at School of Architecture and planning, Chennai and
          obtained Master in town planning from the same institution and got a Gold medal in both the
          degrees.
        </p>
        <p>
          By DECEMBER 1984 he established his firm &ldquo;P. G. Sivakumaar &amp; Associates&rdquo;.
          His initial practices were more into alternative techniques and more of site visits. Over
          the past three decades the practices have pioneered cost effective, climate responsive,
          sustainable over wide range of projects. Later by 1987 branch office at Thanjavur was
          started and by 1992 branch office at Chennai was started.
        </p>
      </FadeIn>
    </div>
  </div>
);

const Person = ({ img, name, quals, role, paras, delay }) => (
  <div className="grid md:grid-cols-[230px_1fr] gap-6 md:gap-8 items-start">
    <FadeIn delay={delay} className="bg-[#eaeaea] p-3 shadow-[6px_6px_10px_rgba(0,0,0,.25)] w-[230px]">
      <img src={asset(img)} alt={name} className="w-full aspect-[4/3.6] object-cover grayscale" />
    </FadeIn>
    <FadeIn delay={delay + 0.15}>
      <h2 className="text-lg">
        <b>{name}</b> <span className="italic text-xs">{quals}</span>
      </h2>
      <p className="text-xs font-bold uppercase mt-1">{role}</p>
      <div className="mt-4 space-y-3 text-[13px] leading-[1.6] text-black/85 indent-8">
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
    <div className="lg:pt-2">
      <Tabs />
    </div>
    <div className="space-y-14 mt-10 lg:mt-0 max-w-[1050px]">
      <Person
        delay={0.2}
        img="ganesh.jpg"
        name="Ar P.S.Ganesh"
        quals="B.Arch.,M.Arch.,(AA,London)"
        role="Project Architect, P.G.Sivakumaar and Associates, Chennai."
        paras={[
          "Graduated from R.V School of Architecture (JUNE 2010), Bangalore. He did his 6-month internship at a renowned firm called JAISIM FOUNTAINHEAD, Bangalore. Soon after graduation, he worked for 3 years with the most celebrated practitioner, Ar. Sanjay Mohe - MINDSPACE ARCHITECTS, Bangalore. Where he was involved with various prestigious projects, which includes, Renovation building in the HUL (Hindustan Unilever) campus, CARE campus Trichy, Aurigene training center, and several other notable projects.",
          "Later, he did his master’s in Sustainable Environmental design from the Architectural Association school of Architecture in LONDON (MAY 2015). Where he did a dissertation on “Affordable housing design” and was displayed at AA PROJECT EXHIBITION 2015 and LONDON DESIGN WEEK.",
          "He joined P.G.Sivakumaar & Associates and maintains an active role in the development throughout the design phases. One of his projects got published in Architectural Footprints Vol. 01, 2015, initiated by the Indian Institute of Architects Tamil Nadu Chapter.",
          "Later, he initiated “GREENVIRON”, a sustainable design division of P.G.Sivakumaar & Associates. He is currently involved in several projects incorporating sustainable techniques.",
        ]}
      />
      <Person
        delay={0.45}
        img="varshini.jpg"
        name="Ar Varshini Thondaiman.,"
        quals="B.Arch., (NIT Trichy)"
        role="Interior Designer/ Architect GREENVIRON ARCHITECTS/STUDIO TWELVE 34 , CHENNAI."
        paras={[
          "Varshini is an integral part of the design team, bringing a refined design sensibility and a strong academic foundation to the practice.",
          "She holds a Bachelor of Architecture from the National Institute of Technology, Tiruchirappalli, graduating with distinction, and was awarded the Joseph Fernando Award for excellence in vernacular architecture.",
          "Her professional experience spans across reputed architectural firms in Chennai, where she has been involved in design development, working drawings, and project coordination.",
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
    <Page testId="people-page" lightLogo={isFounder}>
      {isFounder ? <Founder /> : <KeyPeople />}
    </Page>
  );
}
