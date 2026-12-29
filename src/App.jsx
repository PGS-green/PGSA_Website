import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";
import { Toaster } from "sonner";
import Lenis from "lenis";

import Intro from "./components/Intro";
import Home from "./pages/Home";
import About from "./pages/About";
import People from "./pages/People";
import Team from "./pages/Team";
import Press from "./pages/Press";
import Works from "./pages/Works";
import Contact from "./pages/Contact";
import Careers from "./pages/Careers";
import StartProject from "./pages/StartProject";
import { protectImages } from "./lib/protect";
import { scrollToTop, setLenis } from "./lib/scroll";

// Kept out of the public bundle: visitors never download the admin code.
const Admin = lazy(() => import("./admin/Admin"));

const AnimatedRoutes = () => {
  const location = useLocation();

  useEffect(() => {
    scrollToTop();
  }, [location.pathname]);

  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/people" element={<People />} />
        <Route path="/people/:sub" element={<People />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/team" element={<Team />} />
        <Route path="/press" element={<Press />} />
        <Route path="/our-works" element={<Works />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/start-a-project" element={<StartProject />} />
        <Route
          path="/admin"
          element={
            <Suspense fallback={null}>
              <Admin />
            </Suspense>
          }
        />
        <Route path="*" element={<Home />} />
      </Routes>
    </motion.div>
  );
};

export default function App() {
  const [introDone, setIntroDone] = useState(() => window.location.pathname !== "/");
  const finish = useCallback(() => setIntroDone(true), []);

  useEffect(protectImages, []);

  useEffect(() => {
    let raf;
    const lenis = new Lenis({ lerp: 0.09 });
    setLenis(lenis);
    const loop = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        {introDone ? <AnimatedRoutes /> : <Intro onFinish={finish} />}
      </MotionConfig>
      <Toaster position="bottom-right" />
    </BrowserRouter>
  );
}
