import { useEffect, useRef } from "react";
import { gsap } from "../lib/scroll";
import { GEN } from "../data/media";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(overlayRef.current, { opacity: 1 }, { opacity: 0, duration: 1.4, delay: 0.15 })
        .fromTo(imgRef.current, { scale: 1.25, opacity: 0 }, { scale: 1.05, opacity: 1, duration: 2.1 }, 0.1)
        .from(".hero-line", { yPercent: 130, duration: 1, stagger: 0.12 }, 0.9)
        .from(".hero-sub", { y: 24, opacity: 0, duration: 0.9 }, "-=0.5")
        
        .from(".hero-meta", { opacity: 0, duration: 0.8, stagger: 0.1 }, "-=0.4");

      gsap.to(imgRef.current, {
        scale: 1.22,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-copy", {
        yPercent: -40,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="top" className="relative h-[100svh] overflow-hidden bg-deep-ocean">
      <div ref={imgRef} className="absolute inset-0 will-change-transform">
        <img
          src={GEN.hero}
          alt="A MARITERRA container ship crossing the open ocean at dusk"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-ocean via-deep-ocean/30 to-deep-ocean/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-ocean/70 via-transparent to-deep-ocean/40" />
      </div>

      <div ref={overlayRef} className="pointer-events-none absolute inset-0 z-30 bg-deep-ocean" />

      <div className="hero-copy relative z-20 mx-auto flex h-full max-w-[1600px] flex-col justify-end px-6 pb-16 md:px-10 md:pb-20">
        <p className="hero-meta mb-6 font-body text-[11px] uppercase tracking-[0.3em] text-seafoam">
          Global Ocean Logistics · Since 2008
        </p>

        <h1 className="font-display text-[13vw] font-medium leading-[0.92] tracking-tight text-warm-white sm:text-[9vw] md:text-[7.2vw] lg:text-[6.4vw]">
          <span className="reveal-mask"><span className="hero-line block">MOVING THE WORLD.</span></span>
          <span className="reveal-mask"><span className="hero-line block text-seafoam">ONE OCEAN AT A TIME.</span></span>
        </h1>

        <div className="mt-8 flex flex-col justify-between gap-8 md:mt-10 md:flex-row md:items-end">
          <p className="hero-sub max-w-md font-body text-base text-soft-grey md:text-lg">
            Global ocean logistics engineered for a world that never stops moving.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#network"
              data-cursor="interactive"
              className="hero-cta inline-flex items-center gap-2 bg-warm-white px-6 py-3.5 font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-deep-ocean transition-transform hover:-translate-y-0.5"
            >
              Explore Our Network
            </a>
            <a
              href="#capabilities"
              data-cursor="interactive"
              className="hero-cta inline-flex items-center gap-2 border border-white/25 px-6 py-3.5 font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-warm-white transition-colors hover:border-seafoam hover:text-seafoam"
            >
              Our Capabilities
            </a>
          </div>
        </div>

        <div className="hero-meta mt-12 flex items-center justify-between border-t border-white/15 pt-5 font-body text-[10px] uppercase tracking-[0.25em] text-soft-grey/70">
          <span>Global Ocean Logistics</span>
          <span className="hidden sm:inline">Since 2008</span>
          <span>01 / 10</span>
        </div>
      </div>
    </section>
  );
}
