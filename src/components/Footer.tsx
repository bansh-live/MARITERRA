const LINKS = ["ABOUT", "SOLUTIONS", "NETWORK", "INSIGHTS", "CONTACT"];

export default function Footer() {
  return (
    <footer className="relative bg-midnight px-6 pb-8 pt-20 md:px-10">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col justify-between gap-14 border-b border-white/10 pb-14 md:flex-row">
          <div>
            <p className="font-display text-3xl tracking-[0.14em] text-warm-white">MARITERRA</p>
            <p className="mt-3 font-body text-xs uppercase tracking-[0.25em] text-soft-grey/70">
              Global Ocean Logistics
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-4 sm:grid-cols-5">
              {LINKS.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="font-body text-[11px] uppercase tracking-[0.2em] text-soft-grey transition-colors hover:text-seafoam"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-4 pt-8 font-body text-[10px] uppercase tracking-[0.2em] text-soft-grey/50 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Mariterra Ocean Logistics. All rights reserved.</span>
          <span>Est. 2008 — Registered Global Carrier No. MT-08-2201</span>
          <span>Moving the world, one ocean at a time.</span>
        </div>
      </div>
    </footer>
  );
}
