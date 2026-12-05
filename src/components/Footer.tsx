import { Link } from "react-router";

import { NAV_LINKS } from "@/components/Nav";
import { Mail } from "lucide-react";

import { useContent } from "@/content/store";

export function Footer() {
  const { text: t, profiles: PROFILES } = useContent();
  const EMAIL = t.email;
  return (
    <footer className="relative border-t border-white/[0.07] px-4 pt-16 pb-10">
      <span className="absolute top-[-1px] left-0 h-px w-24 bg-brand md:w-40" aria-hidden />
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div className="md:col-span-2 lg:col-span-1">
            <img src="./logo.png?v=3" alt="Adesoba" width={751} height={120} loading="lazy" className="h-[18px] w-auto" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-neutral-500">
              {t["footer.address"]}
            </p>
            <a href={`mailto:${EMAIL}`} className="mt-4 inline-flex items-center gap-2 py-1.5 text-sm text-neutral-300 transition-colors hover:text-white">
              <Mail className="size-4 text-brand" /> {EMAIL}
            </a>
          </div>
          <nav aria-label="Pages">
            <p className="text-xs tracking-[0.2em] text-neutral-600 uppercase">Pages</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
              {[...NAV_LINKS, { to: "/contact", label: "Contact" }].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="inline-block py-1.5 text-neutral-400 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-xs tracking-[0.2em] text-neutral-600 uppercase">Profiles</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
              {PROFILES.map((p) => (
                <li key={p.name + p.url}>
                  <a href={p.url} target="_blank" rel="noopener" className="inline-block py-1.5 text-neutral-400 transition-colors hover:text-white">
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-white/[0.07] pt-8 text-sm text-neutral-600 md:flex-row md:items-center md:justify-between">
          <span>&copy; {new Date().getFullYear()} {t["footer.name"]}</span>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="self-start py-2 transition-colors hover:text-white">
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
