export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] px-4 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 text-sm text-neutral-500 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-5">
          <img src="./logo-wordmark.png" alt="Adesoba" width={720} height={120} loading="lazy" className="h-4 w-auto opacity-70" />
          <span>&copy; {new Date().getFullYear()} Engr. O.C Adesoba</span>
        </div>
        <p className="text-neutral-400">Built by team lead - Olamide</p>
        <a href="#top" className="transition-colors hover:text-white">Back to top</a>
      </div>
    </footer>
  );
}
