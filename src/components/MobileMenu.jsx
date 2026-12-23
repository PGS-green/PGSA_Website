import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { asset, EASE, NAV } from "../data";
import { lockScroll } from "../lib/scroll";

const slug = (s) => s.toLowerCase().replace(/\s+/g, "-");

const Panel = ({ onClose }) => {
  const panel = useRef(null);
  const close = useRef(null);

  useEffect(() => {
    const opener = document.activeElement;
    const unlock = lockScroll();
    close.current?.focus({ preventScroll: true });

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab") return;
      const items = panel.current.querySelectorAll("a, button");
      const edge = e.shiftKey ? items[0] : items[items.length - 1];
      if (document.activeElement === edge) {
        e.preventDefault();
        (e.shiftKey ? items[items.length - 1] : items[0]).focus();
      }
    };
    // The panel only exists below the desktop breakpoint.
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = (e) => e.matches && onClose();

    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
      unlock();
      opener?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <motion.div
      ref={panel}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      data-testid="mobile-menu"
      data-lenis-prevent
      className="fixed inset-0 z-[90] bg-black text-white flex flex-col px-6 pt-5 pb-8 overflow-y-auto overscroll-contain"
      /* Slides as one solid sheet. It never fades, so the hero cannot show through. */
      initial={{ y: "-100%" }}
      animate={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <div className="flex justify-between items-center shrink-0">
        <img src={asset("logo-light.png")} alt="PGSA" className="h-9" />
        <button
          ref={close}
          type="button"
          data-testid="mobile-menu-close"
          aria-label="Close menu"
          onClick={onClose}
          className="w-11 h-11 -mr-2 grid place-items-center"
        >
          <X />
        </button>
      </div>
      <nav className="mt-8 flex flex-col">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            onClick={onClose}
            data-testid={`mobile-nav-${slug(item.label)}`}
            className={({ isActive }) =>
              "f-bodoni text-4xl py-2 " + (isActive ? "text-[var(--pill-active)]" : "text-white")
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </motion.div>
  );
};

/* Rendered on <body>, outside the page's own fade-in, so page transitions
   cannot make it translucent or leave it stacked under the hero. */
export default function MobileMenu({ open, onClose }) {
  return createPortal(
    <AnimatePresence>{open && <Panel onClose={onClose} />}</AnimatePresence>,
    document.body
  );
}
