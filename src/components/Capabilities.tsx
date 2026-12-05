import { useEffect, useRef, useState } from "react";
import { gsap } from "../lib/scroll";
import { CAPABILITIES } from "../data/media";

export default function Capabilities() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cap-row", {
        opacity: 0,
        y: 40,
        duration: 0.9,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="solutions-list" className="relative bg-deep-ocean py-28 md:py-36">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="mb-16 max-w-2xl">
          <p className="mb-4 font-body text-[11px] uppercase tracking-[0.3em] text-teal">05 — Capabilities</p>
          <h2 className="font-display text-[9vw] font-medium leading-[0.95] tracking-tight text-warm-white md:text-[4vw]">
            END-TO-END LOGISTICS, ENGINEERED.
          </h2>
        </div>

        <div className="relative border-t border-white/10">
          {CAPABILITIES.map((cap, i) => (
            <a
              key={cap.n}
              href="#insights"
              data-cursor="interactive"
              className="cap-row group relative flex items-center justify-between border-b border-white/10 py-7 transition-colors md:py-9"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            >
              <div className="flex items-center gap-6 md:gap-12">
                <span className="font-body text-sm text-soft-grey/60 transition-colors group-hover:text-seafoam">{cap.n}</span>
                <h3 className="font-display text-2xl font-medium text-warm-white transition-transform duration-300 group-hover:translate-x-3 sm:text-4xl md:text-5xl">
                  {cap.title}
                </h3>
              </div>
              <span className="hidden font-body text-sm text-soft-grey transition-colors group-hover:text-seafoam md:inline">
                {cap.copy}
              </span>
              <span className="font-display text-2xl text-soft-grey transition-transform duration-300 group-hover:translate-x-2 group-hover:text-seafoam">
                →
              </span>

              <div
                className={`pointer-events-none absolute right-[8%] top-1/2 h-32 w-48 -translate-y-1/2 overflow-hidden shadow-2xl transition-all duration-500 md:h-40 md:w-64 ${
                  active === i ? "scale-100 opacity-100" : "scale-90 opacity-0"
                }`}
              >
                <img src={cap.img} alt="" className="h-full w-full object-cover" loading="lazy" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
