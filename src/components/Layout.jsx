import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { asset, CALL_HREF, CONTACT, NAV } from "../data";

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
  <Link to="/" data-testid="header-logo-link" className="block shrink-0">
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
        onClick={() => setOpen(true)}
        className="lg:hidden bg-black text-white p-2.5 rounded-[3px]"
      >
        <Menu size={20} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="mobile-menu"
            className="fixed inset-0 z-50 bg-black text-white flex flex-col px-6 pt-6 pb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex justify-between items-center">
              <img src={asset("logo-light.png")} alt="PGSA" className="h-9" />
              <button
                data-testid="mobile-menu-close"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="p-2"
              >
                <X />
              </button>
            </div>
            <div className="mt-12 flex flex-col gap-3">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <NavLink
                    to={item.to}
                    onClick={() => setOpen(false)}
                    data-testid={`mobile-nav-${slug(item.label)}`}
                    className={
                      "f-bodoni text-4xl " +
                      (isActive(item.to, pathname) ? "text-[var(--pill-active)]" : "text-white")
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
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
      href={CALL_HREF}
      data-testid="cta-call"
      className={
        "inline-flex items-center gap-2 f-cafe uppercase tracking-[0.14em] text-xs px-6 py-3.5 rounded-full border transition-[background-color,color] duration-300 " +
        (dark
          ? "border-black text-black hover:bg-black hover:text-white"
          : "border-white text-white hover:bg-white hover:text-black")
      }
    >
      <Phone size={14} /> Call {CONTACT.phoneTel ? CONTACT.phone : "the Studio"}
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
    <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row justify-between gap-3 text-xs text-zinc-400 f-cafe tracking-wide">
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
