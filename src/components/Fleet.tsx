import { useEffect, useRef } from "react";
import { gsap } from "../lib/scroll";
import { FLEET_PANELS } from "../data/media";

export default function Fleet() {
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
      return () => mm.revert();
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-deep-ocean">
      <div className="flex h-auto flex-col justify-center py-24 md:h-screen md:py-0">
        <div
          ref={trackRef}
          className="flex flex-col gap-10 px-6 md:w-max md:flex-row md:items-center md:gap-0 md:px-10"
        >
          <div className="flex w-full shrink-0 flex-col justify-center md:h-[70vh] md:w-[46vw] md:pr-16">
            <p className="mb-4 font-body text-[11px] uppercase tracking-[0.3em] text-teal">07 — Fleet</p>
            <h2 className="font-display text-[11vw] font-medium leading-[0.95] tracking-tight text-warm-white md:text-[4.6vw]">
              BUILT TO MOVE <br /> <span className="text-soft-grey">WHAT MATTERS.</span>
            </h2>
            <p className="mt-6 max-w-sm font-body text-base text-soft-grey">
              A fleet and terminal network engineered for scale, speed and precision — panel by panel.
            </p>
          </div>

          {FLEET_PANELS.map((panel) => (
            <div key={panel.n} className="relative w-full shrink-0 overflow-hidden md:mr-8 md:h-[70vh] md:w-[58vw]">
              <div className="aspect-[4/3] w-full overflow-hidden md:aspect-auto md:h-full">
                <img src={panel.img} alt={panel.title} className="h-full w-full object-cover" loading="lazy" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-deep-ocean/85 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 md:p-10">
                <p className="font-body text-sm text-seafoam">{panel.n}</p>
                <h3 className="mt-2 font-display text-3xl font-medium text-warm-white md:text-5xl">{panel.title}</h3>
                <p className="mt-3 max-w-sm font-body text-sm text-soft-grey">{panel.copy}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
