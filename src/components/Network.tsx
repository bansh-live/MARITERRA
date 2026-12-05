import { useEffect, useRef } from "react";
import { gsap } from "../lib/scroll";
import { NETWORK_NODES, NETWORK_ROUTES } from "../data/media";

const STATS = [
  { value: "120+", label: "Countries" },
  { value: "350+", label: "Port Connections" },
  { value: "24/7", label: "Global Operations" },
];

function routePath(a: { x: number; y: number }, b: { x: number; y: number }) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2 - Math.abs(a.x - b.x) * 0.14;
  return `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`;
}

export default function Network() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".net-heading .wm-word", {
        yPercent: 110,
        duration: 1,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 70%" },
      });

      gsap.utils.toArray<SVGPathElement>(".net-route").forEach((path, i) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.6,
          delay: i * 0.12,
          ease: "power2.inOut",
          scrollTrigger: { trigger: ref.current, start: "top 55%" },
        });
      });

      gsap.from(".net-node", {
        scale: 0,
        opacity: 0,
        transformOrigin: "center",
        duration: 0.6,
        stagger: 0.08,
        ease: "back.out(2)",
        scrollTrigger: { trigger: ref.current, start: "top 55%" },
      });

      gsap.utils.toArray<HTMLElement>(".net-stat-value").forEach((el) => {
        const target = el.dataset.value || "";
        const isCountable = /^\d+\+?$/.test(target);
        if (!isCountable) {
          el.textContent = target;
          return;
        }
        const numeric = parseInt(target, 10);
        const counter = { val: 0 };
        gsap.to(counter, {
          val: numeric,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => {
            el.textContent = target.replace(/^\d+/, Math.floor(counter.val).toString());
          },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="network" className="relative overflow-hidden bg-midnight py-28 md:py-36">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="net-heading mb-16 max-w-2xl">
          <p className="mb-6 font-body text-[11px] uppercase tracking-[0.3em] text-teal">02 — The Network</p>
          <h2 className="font-display text-[10vw] font-medium leading-[0.95] tracking-tight text-warm-white md:text-[4.6vw]">
            <span className="reveal-mask"><span className="wm-word block">A NETWORK</span></span>
            <span className="reveal-mask"><span className="wm-word block text-soft-grey">WITHOUT BORDERS.</span></span>
          </h2>
        </div>

        <div className="relative mx-auto aspect-[16/9] w-full max-w-6xl">
          <svg viewBox="0 0 100 60" className="absolute inset-0 h-full w-full" aria-hidden="true">
            {/* graticule */}
            {Array.from({ length: 7 }).map((_, i) => (
              <ellipse key={`lat-${i}`} cx="50" cy="30" rx={8 * (i + 1)} ry={4 * (i + 1)} fill="none" stroke="#B7C0C4" strokeOpacity="0.08" />
            ))}
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={`lon-${i}`} x1={i * 12.5} y1="0" x2={i * 12.5} y2="60" stroke="#B7C0C4" strokeOpacity="0.06" />
            ))}
            <line x1="0" y1="30" x2="100" y2="30" stroke="#B7C0C4" strokeOpacity="0.1" />

            {NETWORK_ROUTES.map(([a, b], i) => (
              <path
                key={i}
                className="net-route"
                d={routePath(NETWORK_NODES[a], NETWORK_NODES[b])}
                fill="none"
                stroke="#2AA6A0"
                strokeWidth="0.25"
                strokeLinecap="round"
                opacity="0.8"
              />
            ))}

            {NETWORK_NODES.map((node) => (
              <g key={node.name} className="net-node">
                <circle cx={node.x} cy={node.y} r="1.6" fill="#06141F" stroke="#76D6C7" strokeWidth="0.3" />
                <circle cx={node.x} cy={node.y} r="0.6" fill="#76D6C7" />
              </g>
            ))}
          </svg>

          {NETWORK_NODES.map((node) => (
            <span
              key={node.name}
              className="absolute font-body text-[10px] uppercase tracking-[0.15em] text-soft-grey"
              style={{ left: `${node.x}%`, top: `${node.y}%`, transform: "translate(10px, -50%)" }}
            >
              {node.name}
            </span>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-white/10 pt-10 sm:grid-cols-3">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="net-stat-value font-display text-5xl text-warm-white md:text-6xl" data-value={s.value}>
                0
              </p>
              <p className="mt-3 font-body text-[11px] uppercase tracking-[0.22em] text-soft-grey">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
