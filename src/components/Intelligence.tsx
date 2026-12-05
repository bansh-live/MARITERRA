import { useEffect, useRef } from "react";
import { gsap } from "../lib/scroll";

const STEPS = [
  { label: "TRACK", copy: "Every container, vessel and route monitored continuously." },
  { label: "ANALYZE", copy: "Signals from the network processed in real time." },
  { label: "OPTIMIZE", copy: "Routes and schedules refined for speed and efficiency." },
  { label: "DELIVER", copy: "Precise, predictable delivery — every time." },
];

export default function Intelligence() {
  const ref = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".int-heading .wm-word", {
        yPercent: 110,
        duration: 1,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });

      const path = pathRef.current;
      const dot = dotRef.current;
      if (path && dot) {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });

        const tl = gsap.timeline({
          scrollTrigger: { trigger: ref.current, start: "top 60%", end: "bottom 70%", scrub: 0.6 },
        });

        tl.to(path, { strokeDashoffset: 0, ease: "none", duration: 1 }, 0);
        tl.to(
          {},
          {
            duration: 1,
            ease: "none",
            onUpdate: function () {
              const progress = this.progress();
              const point = path.getPointAtLength(progress * len);
              gsap.set(dot, { attr: { cx: point.x, cy: point.y } });
              document.querySelectorAll<HTMLElement>(".int-step").forEach((el, i) => {
                const threshold = i / (STEPS.length - 1);
                gsap.to(el, { opacity: progress >= threshold - 0.12 ? 1 : 0.35, duration: 0.3, overwrite: "auto" });
              });
            },
          },
          0
        );
      }
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden bg-midnight py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="int-heading mb-20 max-w-2xl">
          <p className="mb-4 font-body text-[11px] uppercase tracking-[0.3em] text-teal">08 — Intelligent Logistics</p>
          <h2 className="font-display text-[10vw] font-medium leading-[0.95] tracking-tight text-warm-white md:text-[4.4vw]">
            <span className="reveal-mask"><span className="wm-word block">LOGISTICS,</span></span>
            <span className="reveal-mask"><span className="wm-word block text-soft-grey">WITH INTELLIGENCE.</span></span>
          </h2>
        </div>

        <div className="relative">
          <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="absolute left-0 top-6 h-24 w-full md:top-8" aria-hidden="true">
            <path d="M 6 10 L 34 10 L 46 10 L 66 10 L 94 10" fill="none" stroke="#0B3444" strokeWidth="0.3" />
            <path ref={pathRef} d="M 6 10 L 34 10 L 46 10 L 66 10 L 94 10" fill="none" stroke="#2AA6A0" strokeWidth="0.3" />
            <circle ref={dotRef} cx="6" cy="10" r="1.1" fill="#76D6C7" />
          </svg>

          <div className="grid grid-cols-2 gap-y-16 pt-24 md:grid-cols-4 md:gap-x-8 md:pt-32">
            {STEPS.map((step) => (
              <div key={step.label} className="int-step" style={{ opacity: 0.35 }}>
                <p className="font-display text-2xl font-medium tracking-tight text-warm-white md:text-3xl">{step.label}</p>
                <p className="mt-3 max-w-[220px] font-body text-sm text-soft-grey">{step.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
