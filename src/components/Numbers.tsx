import { useEffect, useRef } from "react";
import { gsap } from "../lib/scroll";

const STATS = [
  { value: 450, suffix: "K+", label: "Containers Moved" },
  { value: 98.7, suffix: "%", label: "On-Time Performance", decimals: 1 },
  { value: 120, suffix: "+", label: "Countries" },
  { value: 24, suffix: "/7", label: "Global Operations" },
];

export default function Numbers() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".stat-value").forEach((el, i) => {
        const stat = STATS[i];
        const counter = { val: 0 };
        gsap.to(counter, {
          val: stat.value,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => {
            el.textContent = counter.val.toFixed(stat.decimals || 0) + stat.suffix;
          },
        });
      });

      gsap.from(".stat-block", {
        opacity: 0,
        y: 30,
        duration: 0.9,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative bg-ocean py-28 md:py-36">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <p className="mb-16 font-body text-[11px] uppercase tracking-[0.3em] text-teal">06 — The Numbers</p>
        <div className="grid grid-cols-1 gap-14 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="stat-block border-t border-white/15 pt-6">
              <p className="stat-value font-display text-[13vw] leading-none text-warm-white sm:text-6xl lg:text-7xl">
                0{s.suffix}
              </p>
              <p className="mt-4 font-body text-[11px] uppercase tracking-[0.22em] text-soft-grey">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
