import { useEffect, useRef } from "react";
import { gsap } from "../lib/scroll";
import { FLEET_IMAGES, PORTS, TRUCKS, WAREHOUSES, EDITORIAL } from "../data/media";

const STAGES = [
  { label: "SHIP", copy: "The vessel carries cargo across open water.", img: FLEET_IMAGES[4] },
  { label: "PORT", copy: "Terminals receive and process every container.", img: PORTS[1] },
  { label: "TRUCK", copy: "Inland transport continues the route by road.", img: TRUCKS[1] },
  { label: "WAREHOUSE", copy: "Strategic storage bridges the final distance.", img: WAREHOUSES[0] },
  { label: "DESTINATION", copy: "Cargo arrives — precisely, reliably, on time.", img: EDITORIAL[2] },
];

export default function OceanToDestination() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".otd-heading .wm-word", {
        yPercent: 110,
        duration: 1,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });

      gsap.to(".otd-line-fill", {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: ".otd-track", start: "top 60%", end: "bottom 60%", scrub: 0.6 },
      });

      gsap.utils.toArray<HTMLElement>(".otd-stage").forEach((stage) => {
        gsap.from(stage, {
          opacity: 0,
          y: 60,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: { trigger: stage, start: "top 82%" },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden bg-deep-ocean py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="otd-heading mb-20 max-w-2xl">
          <p className="mb-4 font-body text-[11px] uppercase tracking-[0.3em] text-teal">09 — From Ocean to Destination</p>
          <h2 className="font-display text-[10vw] font-medium leading-[0.95] tracking-tight text-warm-white md:text-[4.4vw]">
            <span className="reveal-mask"><span className="wm-word block">ONE ROUTE.</span></span>
            <span className="reveal-mask"><span className="wm-word block text-soft-grey">EVERY MILE COVERED.</span></span>
          </h2>
        </div>

        <div className="otd-track relative">
          <div className="absolute left-4 top-0 h-full w-px bg-white/10 md:left-1/2">
            <div className="otd-line-fill h-full w-full origin-top scale-y-0 bg-seafoam" />
          </div>

          <div className="flex flex-col gap-16 md:gap-24">
            {STAGES.map((stage, i) => (
              <div
                key={stage.label}
                className={`otd-stage relative flex flex-col gap-6 pl-12 md:flex-row md:items-center md:gap-14 md:pl-0 ${
                  i % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <span className="absolute left-2.5 top-1 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-seafoam bg-deep-ocean md:left-1/2" />
                <div className="w-full overflow-hidden md:w-1/2">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img src={stage.img} alt={stage.label} className="h-full w-full object-cover" loading="lazy" />
                  </div>
                </div>
                <div className="w-full md:w-1/2 md:px-8">
                  <p className="font-body text-xs uppercase tracking-[0.25em] text-seafoam">0{i + 1}</p>
                  <h3 className="mt-2 font-display text-3xl font-medium text-warm-white md:text-4xl">{stage.label}</h3>
                  <p className="mt-3 max-w-sm font-body text-base text-soft-grey">{stage.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
