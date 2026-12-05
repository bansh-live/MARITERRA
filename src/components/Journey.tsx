import { useEffect, useRef } from "react";
import { gsap } from "../lib/scroll";
import { JOURNEY_STAGES } from "../data/media";

export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const images = gsap.utils.toArray<HTMLElement>(".journey-image");
      const texts = gsap.utils.toArray<HTMLElement>(".journey-text");
      const dots = gsap.utils.toArray<HTMLElement>(".journey-dot");
      const count = images.length;

      gsap.set(images, { opacity: 0, scale: 1.16, xPercent: 4 });
      gsap.set(images[0], { opacity: 1, scale: 1.05, xPercent: 0 });
      gsap.set(texts, { opacity: 0, y: 36 });
      gsap.set(texts[0], { opacity: 1, y: 0 });
      gsap.set(dots[0], { backgroundColor: "#76D6C7", scale: 1.4 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * (count - 1) * 1.15}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
        },
      });

      for (let i = 1; i < count; i++) {
        const label = `s${i}`;
        tl.addLabel(label, i - 1);
        tl.to(images[i - 1], { opacity: 0, scale: 0.92, xPercent: -5, duration: 1, ease: "power2.inOut" }, label);
        tl.to(images[i], { opacity: 1, scale: 1.05, xPercent: 0, duration: 1, ease: "power2.inOut" }, label);
        tl.to(texts[i - 1], { opacity: 0, y: -30, duration: 0.5, ease: "power2.in" }, label);
        tl.to(texts[i], { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, `${label}+=0.35`);
        tl.to(dots[i - 1], { backgroundColor: "#2AA6A0", scale: 1, duration: 0.4 }, label);
        tl.to(dots[i], { backgroundColor: "#76D6C7", scale: 1.4, duration: 0.4 }, label);
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen w-full overflow-hidden bg-deep-ocean">
      <div className="absolute inset-0">
        {JOURNEY_STAGES.map((stage) => (
          <div key={stage.key} className="journey-image absolute inset-0">
            <img src={stage.img} alt={stage.title} className="h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-ocean via-deep-ocean/40 to-deep-ocean/50" />
            <div className="absolute inset-0 bg-deep-ocean/25" />
          </div>
        ))}
      </div>

      <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-between px-6 py-12 md:px-10 md:py-16">
        <div className="flex items-center justify-between">
          <p className="font-body text-[11px] uppercase tracking-[0.3em] text-teal">03 — The Journey</p>
          <p className="font-body text-[11px] uppercase tracking-[0.3em] text-soft-grey">Origin → Delivery</p>
        </div>

        <div className="relative">
          {JOURNEY_STAGES.map((stage) => (
            <div key={stage.key} className="journey-text absolute bottom-0 left-0 max-w-xl">
              <p className="font-display text-6xl text-seafoam/80 md:text-7xl">{stage.n}</p>
              <p className="mt-2 font-body text-xs font-semibold uppercase tracking-[0.3em] text-seafoam">{stage.key}</p>
              <h3 className="mt-4 font-display text-4xl font-medium leading-tight text-warm-white md:text-5xl">
                {stage.title}
              </h3>
              <p className="mt-4 max-w-md font-body text-base text-soft-grey">{stage.copy}</p>
            </div>
          ))}
          <div className="h-[168px] md:h-[176px]" aria-hidden="true" />
        </div>

        <div className="flex items-center gap-3">
          {JOURNEY_STAGES.map((stage) => (
            <span key={stage.key} className="journey-dot h-1.5 w-1.5 rounded-full bg-ocean transition-colors" />
          ))}
        </div>
      </div>
    </section>
  );
}
