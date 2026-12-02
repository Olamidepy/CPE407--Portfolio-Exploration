import { Link } from "react-router";

import { NAV_LINKS } from "@/components/Nav";
import { PROFILES } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.07] px-4 pt-16 pb-10">
      <span className="absolute top-[-1px] left-0 h-px w-24 bg-brand md:w-40" aria-hidden />
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <img src="./logo-wordmark.png" alt="Adesoba" width={720} height={120} loading="lazy" className="h-[18px] w-auto" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-neutral-500">
              Department of Computer Engineering, Federal University of Technology, Akure, Ondo State, Nigeria.
            </p>
          </div>
          <nav aria-label="Pages">
            <p className="text-xs tracking-[0.2em] text-neutral-600 uppercase">Pages</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {[...NAV_LINKS, { to: "/contact", label: "Contact" }].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-neutral-400 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-xs tracking-[0.2em] text-neutral-600 uppercase">Profiles</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {PROFILES.map((p) => (
                <li key={p.name}>
                  <a href={p.url} target="_blank" rel="noopener" className="text-neutral-400 transition-colors hover:text-white">
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-white/[0.07] pt-8 text-sm text-neutral-600 md:flex-row md:items-center md:justify-between">
          <span>&copy; {new Date().getFullYear()} Engr. O.C Adesoba</span>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="self-start transition-colors hover:text-white">
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
