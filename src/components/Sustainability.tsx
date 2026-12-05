import { useEffect, useRef } from "react";
import { gsap } from "../lib/scroll";
import { GEN } from "../data/media";

const POINTS = [
  { label: "Route Optimization", copy: "Smarter routing reduces distance and idle time across the network." },
  { label: "Fuel Efficiency", copy: "Modern vessels and speed optimization lower fuel consumption." },
  { label: "Reduced Emissions", copy: "Continuous investment in cleaner operations, port to port." },
  { label: "Smarter Operations", copy: "Data-driven decisions minimise waste at every stage." },
];

export default function Sustainability() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".sus-heading .wm-word", {
        yPercent: 110,
        duration: 1,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
      gsap.from(".sus-point", {
        opacity: 0,
        y: 24,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: { trigger: ".sus-points", start: "top 80%" },
      });
      gsap.fromTo(
        ".sus-image",
        { clipPath: "inset(12% 12% 12% 12%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.3,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 65%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden bg-warm-white py-28 text-deep-ocean md:py-36">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="sus-heading mb-16 max-w-2xl">
          <p className="mb-4 font-body text-[11px] uppercase tracking-[0.3em] text-teal">10 — Sustainability</p>
          <h2 className="font-display text-[10vw] font-medium leading-[0.95] tracking-tight text-deep-ocean md:text-[4.4vw]">
            <span className="reveal-mask"><span className="wm-word block">A BETTER ROUTE</span></span>
            <span className="reveal-mask"><span className="wm-word block text-ocean/70">FOR THE PLANET.</span></span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-8">
          <div className="sus-image overflow-hidden md:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img src={GEN.sustainability} alt="Calm turquoise ocean waters" className="h-full w-full object-cover" loading="lazy" />
            </div>
          </div>

          <div className="sus-points md:col-span-5 md:col-start-8">
            <div className="flex flex-col gap-10">
              {POINTS.map((p) => (
                <div key={p.label} className="sus-point border-t border-deep-ocean/10 pt-5">
                  <h3 className="font-display text-xl font-medium text-deep-ocean">{p.label}</h3>
                  <p className="mt-2 max-w-sm font-body text-sm text-ocean/70">{p.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
