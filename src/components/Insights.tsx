import { useEffect, useRef } from "react";
import { gsap } from "../lib/scroll";
import { INSIGHTS } from "../data/media";

export default function Insights() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".ins-heading .wm-word", {
        yPercent: 110,
        duration: 1,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
      gsap.from(".ins-card", {
        opacity: 0,
        y: 50,
        duration: 0.9,
        stagger: 0.14,
        ease: "power2.out",
        scrollTrigger: { trigger: ".ins-grid", start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="insights" className="relative bg-deep-ocean py-28 md:py-36">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="ins-heading mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 font-body text-[11px] uppercase tracking-[0.3em] text-teal">11 — Insights</p>
            <h2 className="font-display text-[10vw] font-medium leading-[0.95] tracking-tight text-warm-white md:text-[4.2vw]">
              <span className="reveal-mask"><span className="wm-word block">FROM THE WORLD</span></span>
              <span className="reveal-mask"><span className="wm-word block text-soft-grey">OF LOGISTICS.</span></span>
            </h2>
          </div>
        </div>

        <div className="ins-grid grid grid-cols-1 gap-8 md:grid-cols-3">
          {INSIGHTS.map((item) => (
            <a key={item.title} href="#" data-cursor="interactive" className="ins-card group relative block overflow-hidden">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-ocean via-deep-ocean/20 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-body text-[10px] uppercase tracking-[0.25em] text-seafoam">{item.tag}</p>
                <h3 className="mt-3 font-display text-2xl font-medium leading-tight text-warm-white">{item.title}</h3>
                <p className="mt-2 font-body text-sm text-soft-grey">{item.copy}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-body text-[11px] uppercase tracking-[0.2em] text-warm-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  Read the story →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
