import { useCallback, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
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
import StartProject from "./pages/StartProject";
import Admin from "./pages/Admin";

let lenis = null;

const AnimatedRoutes = () => {
  const location = useLocation();

  useEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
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
        <Route path="/team" element={<Team />} />
        <Route path="/press" element={<Press />} />
        <Route path="/our-works" element={<Works />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/start-a-project" element={<StartProject />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </motion.div>
  );
};

export default function App() {
  const [introDone, setIntroDone] = useState(() => window.location.pathname !== "/");
  const finish = useCallback(() => setIntroDone(true), []);

  useEffect(() => {
    let raf;
    lenis = new Lenis({ lerp: 0.09 });
    const loop = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenis = null;
    };
  }, []);

  return (
    <BrowserRouter>
      {introDone ? <AnimatedRoutes /> : <Intro onFinish={finish} />}
      <Toaster position="bottom-right" />
    </BrowserRouter>
  );
}
