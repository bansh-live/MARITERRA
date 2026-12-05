import { useEffect, useRef } from "react";
import { gsap } from "../lib/scroll";
import { GEN } from "../data/media";

export default function WorldMoves() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".wm-word", {
        yPercent: 110,
        duration: 1,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
      gsap.from(".wm-copy", {
        opacity: 0,
        y: 24,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: { trigger: ref.current, start: "top 65%" },
      });
      gsap.fromTo(
        ".wm-image",
        { clipPath: "inset(18% 18% 18% 18%)", scale: 1.15 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 70%" },
        }
      );
      gsap.to(".wm-image img", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="about" className="relative overflow-hidden bg-deep-ocean py-28 md:py-40">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-14 px-6 md:grid-cols-12 md:gap-6 md:px-10">
        <div className="md:col-span-7 md:col-start-1">
          <p className="mb-6 font-body text-[11px] uppercase tracking-[0.3em] text-teal">01 — Global Commerce</p>
          <h2 className="font-display text-[11vw] font-medium leading-[0.95] tracking-tight text-warm-white md:text-[5.4vw]">
            <span className="reveal-mask"><span className="wm-word block">THE WORLD</span></span>
            <span className="reveal-mask"><span className="wm-word block">NEVER STOPS</span></span>
            <span className="reveal-mask"><span className="wm-word block text-soft-grey">MOVING.</span></span>
          </h2>
          <p className="wm-copy mt-10 max-w-md font-body text-lg text-soft-grey">
            From raw materials to finished products, global commerce depends on reliable
            movement across oceans — a continuous, precise choreography of ships, ports and people.
          </p>
        </div>

        <div className="wm-image relative md:col-span-5 md:col-start-8 md:-mt-16">
          <div className="aspect-[3/4] w-full overflow-hidden">
            <img
              src={GEN.worldMoves}
              alt="Aerial view of a global container port at dusk"
              className="h-full w-full scale-110 object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-8 -left-8 hidden bg-midnight px-6 py-5 md:block">
            <p className="font-display text-3xl text-seafoam">120+</p>
            <p className="font-body text-[10px] uppercase tracking-[0.2em] text-soft-grey">Countries Served</p>
          </div>
        </div>
      </div>
    </section>
  );
}
