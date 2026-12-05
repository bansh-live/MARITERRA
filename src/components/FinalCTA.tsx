import { useEffect, useRef } from "react";
import { gsap } from "../lib/scroll";
import { GEN } from "../data/media";

export default function FinalCTA() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".final-image", {
        scale: 1.15,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.from(".final-word", {
        yPercent: 110,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 65%" },
      });
      gsap.from(".final-cta-btn", {
        opacity: 0,
        y: 20,
        duration: 0.9,
        delay: 0.3,
        ease: "power2.out",
        scrollTrigger: { trigger: ref.current, start: "top 60%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="start" ref={ref} className="relative flex h-[90vh] items-center justify-center overflow-hidden bg-deep-ocean">
      <div className="final-image absolute inset-0 scale-100">
        <img src={GEN.finalCta} alt="A lone ship on a calm night ocean" className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-deep-ocean/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-ocean via-transparent to-deep-ocean/50" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p className="mb-6 font-body text-[11px] uppercase tracking-[0.3em] text-seafoam">Start a Journey</p>
        <h2 className="font-display text-[11vw] font-medium leading-[0.98] tracking-tight text-warm-white sm:text-6xl md:text-7xl">
          <span className="reveal-mask"><span className="final-word block">WHEREVER THE WORLD MOVES,</span></span>
          <span className="reveal-mask"><span className="final-word block text-soft-grey">WE MOVE WITH IT.</span></span>
        </h2>

        <a
          href="#top"
          data-cursor="interactive"
          className="final-cta-btn mt-12 inline-flex items-center gap-3 bg-warm-white px-8 py-4 font-body text-xs font-semibold uppercase tracking-[0.2em] text-deep-ocean transition-transform hover:-translate-y-0.5"
        >
          Start a Journey <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
