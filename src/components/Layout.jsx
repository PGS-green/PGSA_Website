import { useCallback, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, Phone } from "lucide-react";
import { asset, EMAIL, MAIN_PHONE, NAV, OFFICES } from "../data";
import MobileMenu from "./MobileMenu";

const slug = (s) => s.toLowerCase().replace(/\s+/g, "-");
const isActive = (to, path) => (to === "/" ? path === "/" : path.startsWith(to));

const NavPill = ({ item, path }) => {
  const active = isActive(item.to, path);
  return (
    <NavLink
      to={item.to}
      data-testid={`nav-${slug(item.label)}`}
      className={
        "f-cafe uppercase text-[11px] tracking-[0.08em] px-3.5 py-[7px] rounded-[3px] shadow-[2px_2px_3px_rgba(0,0,0,.35)] transition-[background-color,transform,color] duration-300 hover:-translate-y-[2px] " +
        (active ? "bg-[var(--pill-active)] text-white" : "bg-black text-white hover:bg-[#2b2b2b]")
      }
    >
      {item.label}
    </NavLink>
  );
};

export const Logo = ({ light }) => (
  <Link to="/" data-testid="header-logo-link" className="flex items-center min-h-[44px] shrink-0">
    <img
      src={asset(light ? "logo-light.png" : "logo-dark.png")}
      alt="PGSA — P. G. Sivakumaar & Associates"
      className="h-9 sm:h-11 lg:h-[52px] w-auto"
    />
  </Link>
);

export const Header = ({ lightLogo }) => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <header className="relative z-40 flex items-start justify-between px-5 sm:px-8 lg:px-10 pt-5 lg:pt-6">
      <span className="hidden lg:block">
        <Logo light={lightLogo} />
      </span>
      <span className="lg:hidden">
        <Logo />
      </span>

      <nav data-testid="main-nav" className="hidden lg:flex gap-[6px] pt-1">
        {NAV.map((item) => (
          <NavPill key={item.to} item={item} path={pathname} />
        ))}
      </nav>

      <button
        data-testid="mobile-menu-toggle"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="lg:hidden bg-black text-white w-11 h-11 grid place-items-center rounded-[3px]"
      >
        <Menu size={20} />
      </button>

      <MobileMenu open={open} onClose={close} />
    </header>
  );
};

export const CTAs = ({ dark = true, className = "" }) => (
  <div className={`flex flex-wrap gap-3 ${className}`}>
    <Link
      to="/start-a-project"
      data-testid="cta-start-project"
      className={
        "group inline-flex items-center gap-2 f-cafe uppercase tracking-[0.14em] text-xs px-6 py-3.5 rounded-full transition-[background-color,transform] duration-300 hover:-translate-y-0.5 " +
        (dark ? "bg-black text-white hover:bg-[#2b2b2b]" : "bg-white text-black")
      }
    >
      Start a Project
      <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:rotate-45" />
    </Link>
    <a
      href={`tel:${MAIN_PHONE.tel}`}
      aria-label={`Call the studio on ${MAIN_PHONE.label}`}
      data-testid="cta-call"
      className={
        "inline-flex items-center gap-2 f-cafe uppercase tracking-[0.14em] text-xs px-6 py-3.5 rounded-full border transition-[background-color,color] duration-300 " +
        (dark
          ? "border-black text-black hover:bg-black hover:text-white"
          : "border-white text-white hover:bg-white hover:text-black")
      }
    >
      <Phone size={14} /> Call the Studio
    </a>
  </div>
);

export const Footer = () => (
  <footer
    data-testid="site-footer"
    className="bg-black text-white px-6 sm:px-10 lg:px-16 py-14"
  >
    <div className="flex flex-col lg:flex-row gap-10 lg:items-end justify-between">
      <div>
        <p className="f-cafe uppercase tracking-[0.3em] text-xs text-zinc-400">
          Have a project in mind?
        </p>
        <p className="f-bodoni text-4xl sm:text-5xl mt-3">
          Let&rsquo;s build something that endures.
        </p>
      </div>
      <CTAs dark={false} />
    </div>
    <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8 text-sm text-zinc-300">
      {OFFICES.map((o) => (
        <div key={o.id}>
          <p className="f-cafe uppercase tracking-[0.2em] text-xs text-zinc-400">{o.title}</p>
          <p className="mt-2 leading-relaxed max-w-xs">{o.address}</p>
          {o.phones.map((p) => (
            <a key={p.tel} href={`tel:${p.tel}`} className="flex items-center w-fit min-h-[44px] sm:min-h-[36px] hover:underline">
              {p.label}
            </a>
          ))}
        </div>
      ))}
      <div>
        <p className="f-cafe uppercase tracking-[0.2em] text-xs text-zinc-400">Email</p>
        <a href={`mailto:${EMAIL}`} className="flex items-center w-fit min-h-[44px] sm:min-h-[36px] hover:underline">
          {EMAIL}
        </a>
      </div>
    </div>
    <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row justify-between gap-3 text-xs text-zinc-400 f-cafe tracking-wide">
      <span>&copy; 2026 P. G. Sivakumaar &amp; Associates. Architecture | Interior Design.</span>
      <span>Tiruchirappalli &middot; Chennai</span>
    </div>
  </footer>
);

export const Page = ({ children, lightLogo, bg = "bg-white", footer = true, testId }) => (
  <div data-testid={testId} className={`min-h-screen ${bg}`}>
    <Header lightLogo={lightLogo} />
    <main>{children}</main>
    {footer && <Footer />}
  </div>
);
