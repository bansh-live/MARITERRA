import { useEffect, useState } from "react";
import { gsap } from "../lib/scroll";

const LINKS = ["ABOUT", "SOLUTIONS", "NETWORK", "INSIGHTS"];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  useEffect(() => {
    gsap.fromTo(
      "#site-nav",
      { opacity: 0, y: -16 },
      { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", delay: 0.2 }
    );
  }, []);

  return (
    <>
      <header
        id="site-nav"
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? "border-b border-white/10 bg-deep-ocean/80 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-10">
          <a href="#top" className="font-display text-lg font-medium tracking-[0.18em] text-warm-white" data-cursor="interactive">
            MARITERRA
          </a>

          <ul className="hidden items-center gap-10 md:flex">
            {LINKS.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  className="group relative font-body text-[11px] font-medium uppercase tracking-[0.18em] text-soft-grey transition-colors hover:text-warm-white"
                  data-cursor="interactive"
                >
                  {link}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-seafoam transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#start"
            className="hidden items-center gap-2 border border-white/20 px-5 py-2.5 font-body text-[11px] font-medium uppercase tracking-[0.18em] text-warm-white transition-colors hover:border-seafoam hover:text-seafoam md:inline-flex"
            data-cursor="interactive"
          >
            Start a Journey <span aria-hidden="true">→</span>
          </a>

          <button
            className="flex flex-col items-end gap-1.5 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`h-px bg-warm-white transition-all duration-300 ${open ? "w-6 translate-y-2 rotate-45" : "w-7"}`} />
            <span className={`h-px bg-warm-white transition-all duration-300 ${open ? "opacity-0" : "w-5"}`} />
            <span className={`h-px bg-warm-white transition-all duration-300 ${open ? "w-6 -translate-y-2 -rotate-45" : "w-7"}`} />
          </button>
        </nav>
      </header>

      {/* Mobile full-screen menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-deep-ocean px-8 transition-all duration-500 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-6">
          {LINKS.map((link, i) => (
            <li
              key={link}
              className="transition-all duration-500"
              style={{
                transitionDelay: open ? `${i * 70 + 100}ms` : "0ms",
                opacity: open ? 1 : 0,
                transform: open ? "translateY(0)" : "translateY(16px)",
              }}
            >
              <a
                href={`#${link.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="font-display text-4xl font-medium tracking-tight text-warm-white"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#start"
          onClick={() => setOpen(false)}
          className="mt-12 inline-flex w-fit items-center gap-2 border border-white/20 px-5 py-3 font-body text-xs font-medium uppercase tracking-[0.18em] text-seafoam"
        >
          Start a Journey →
        </a>
        <p className="mt-16 font-body text-[11px] uppercase tracking-[0.2em] text-soft-grey/60">
          Global Ocean Logistics — Since 2008
        </p>
      </div>
    </>
  );
}
