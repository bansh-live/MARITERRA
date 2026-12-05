import { useEffect } from "react";
import { useSmoothScroll, ScrollTrigger } from "./lib/scroll";
import CustomCursor from "./components/CustomCursor";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import WorldMoves from "./components/WorldMoves";
import Network from "./components/Network";
import Journey from "./components/Journey";
import Cargo from "./components/Cargo";
import Capabilities from "./components/Capabilities";
import Numbers from "./components/Numbers";
import Fleet from "./components/Fleet";
import Intelligence from "./components/Intelligence";
import OceanToDestination from "./components/OceanToDestination";
import Sustainability from "./components/Sustainability";
import Insights from "./components/Insights";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function App() {
  useSmoothScroll();

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const t = setTimeout(refresh, 300);
    return () => {
      window.removeEventListener("load", refresh);
      clearTimeout(t);
    };
  }, []);

  return (
    <div className="relative bg-deep-ocean font-body">
      <CustomCursor />
      <Nav />
      <main>
        <Hero />
        <WorldMoves />
        <Network />
        <Journey />
        <Cargo />
        <Capabilities />
        <Numbers />
        <Fleet />
        <Intelligence />
        <OceanToDestination />
        <Sustainability />
        <Insights />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
