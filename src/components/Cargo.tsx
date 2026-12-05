import { useEffect, useRef } from "react";
import { gsap } from "../lib/scroll";
import { CARGO_CATEGORIES } from "../data/media";

export default function Cargo() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const track = trackRef.current;
        if (!track) return;
        const getDistance = () => track.scrollWidth - window.innerWidth;

        gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${getDistance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      });

      gsap.from(".cargo-heading .wm-word", {
        yPercent: 110,
        duration: 1,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
      });

      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="solutions" className="relative overflow-hidden bg-midnight">
      <div className="flex h-auto flex-col justify-center py-24 md:h-screen md:py-0">
        <div className="cargo-heading mx-auto mb-10 w-full max-w-[1600px] px-6 md:mb-14 md:px-10">
          <p className="mb-4 font-body text-[11px] uppercase tracking-[0.3em] text-teal">04 — What We Move</p>
          <h2 className="font-display text-[10vw] font-medium leading-[0.95] tracking-tight text-warm-white md:text-[4.2vw]">
            <span className="reveal-mask"><span className="wm-word block">CARGO OF EVERY</span></span>
            <span className="reveal-mask"><span className="wm-word block text-soft-grey">SCALE AND KIND.</span></span>
          </h2>
        </div>

        <div
          ref={trackRef}
          className="flex flex-col gap-8 px-6 md:w-max md:flex-row md:gap-0 md:px-10"
        >
          {CARGO_CATEGORIES.map((cat, i) => (
            <div key={cat.title} className="group relative w-full shrink-0 overflow-hidden md:mr-8 md:h-[62vh] md:w-[62vw]">
              <div className="aspect-[4/3] w-full overflow-hidden md:aspect-auto md:h-full">
                <img
                  src={cat.img}
                  alt={cat.title}
                  className="h-full w-full object-cover grayscale-[15%] transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-deep-ocean/90 via-deep-ocean/10 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 md:p-8">
                <p className="font-body text-xs text-soft-grey">0{i + 1}</p>
                <h3 className="mt-2 font-display text-3xl font-medium text-warm-white md:text-4xl">{cat.title}</h3>
                <p className="mt-2 max-w-xs font-body text-sm text-soft-grey">{cat.copy}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
