/* Holds the page still behind full-screen overlays (menu, project viewer).
   Lenis drives scrolling itself, so hiding overflow alone is not enough. */
let lenis = null;
let locks = 0;

export const setLenis = (instance) => {
  lenis = instance;
  if (locks > 0) lenis?.stop();
};

export const scrollToTop = () => {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
};

export const lockScroll = () => {
  locks += 1;
  lenis?.stop();
  document.documentElement.style.overflow = "hidden";
  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks -= 1;
    if (locks > 0) return;
    document.documentElement.style.overflow = "";
    lenis?.start();
  };
};
