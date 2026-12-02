import { useState } from "react";

import { MotionProvider } from "@/components/motion";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Research } from "@/sections/Research";
import { Innovation } from "@/sections/Innovation";
import { Publications } from "@/sections/Publications";
import { Events } from "@/sections/Events";
import { Contact } from "@/sections/Contact";
import type { AreaKey } from "@/data/site";

export default function App() {
  const [area, setArea] = useState<AreaKey | "all">("all");

  const pickArea = (k: AreaKey) => {
    setArea(k);
    const reduce = document.documentElement.classList.contains("no-motion");
    document.getElementById("publications")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <MotionProvider>
      <a href="#main" className="sr-only z-[60] rounded-md bg-white px-4 py-2 text-black focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Research onPick={pickArea} />
        <Innovation />
        <Publications area={area} setArea={setArea} />
        <Events />
        <Contact />
      </main>
      <Footer />
    </MotionProvider>
  );
}
