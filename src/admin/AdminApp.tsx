import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useNavigate } from "react-router";
import type { Session } from "@supabase/supabase-js";
import { ExternalLink, Loader2, LogOut, Menu, X } from "lucide-react";

import { hasSupabase } from "@/lib/env";
import { cn } from "@/lib/utils";
import { supabase } from "./supabase";
import { DirtyCtx } from "./useEditor";
import { displayName, toLoginEmail } from "./username";
import { btn, inputCls } from "./ui";
import Overview from "./pages/Overview";
import Photos from "./pages/Photos";
import TextPage from "./pages/TextPage";
import Publications from "./pages/Publications";
import Research from "./pages/Research";
import Events from "./pages/Events";
import About from "./pages/About";
import Innovation from "./pages/Innovation";
import Hero from "./pages/Hero";
import Links from "./pages/Links";
import Sections from "./pages/Sections";
import Account from "./pages/Account";

const NAV = [
  { to: "", label: "Overview" },
  { to: "photos", label: "Photos" },
  { to: "text", label: "Page text" },
  { to: "hero", label: "Home page hero" },
  { to: "publications", label: "Publications" },
  { to: "research", label: "Research areas" },
  { to: "events", label: "Events" },
  { to: "about", label: "About and CV" },
  { to: "innovation", label: "Innovation" },
  { to: "links", label: "Profiles and metrics" },
  { to: "sections", label: "Custom sections" },
  { to: "account", label: "Account" },
];

function Logo() {
  return (
    <span className="flex items-center gap-3">
      <img src="./logo.png?v=3" alt="Adesoba" className="h-4 w-auto" />
      <span className="rounded-full border border-white/15 px-2 py-0.5 text-[10px] tracking-[0.15em] text-neutral-400 uppercase">Admin</span>
    </span>
  );
}

function NotConfigured() {
  return (
    <div className="mx-auto max-w-lg px-6 py-24">
      <Logo />
      <h1 className="mt-10 text-2xl font-semibold text-white">The admin panel is not connected yet</h1>
      <p className="mt-4 text-sm leading-relaxed text-neutral-400">
        Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to the site's environment variables on Vercel, then redeploy. The setup guide in the
        repository explains each step.
      </p>
    </div>
  );
}

function SignIn() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email: toLoginEmail(username), password });
    setBusy(false);
    if (error) setError(error.message === "Invalid login credentials" ? "That username and password do not match." : error.message);
  }

  return (
    <div className="grid min-h-svh place-items-center px-6">
      <form onSubmit={submit} className="w-full max-w-sm">
        <Logo />
        <h1 className="mt-10 text-2xl font-semibold text-white">Sign in</h1>
        <p className="mt-2 text-sm text-neutral-500">Manage the photos, text and publications on the site.</p>
        <label className="mt-8 block">
          <span className="mb-1.5 block text-xs text-neutral-400">Username</span>
          <input
            className={inputCls}
            type="text"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </label>
        <label className="mt-4 block">
          <span className="mb-1.5 block text-xs text-neutral-400">Password</span>
          <input className={inputCls} type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {error && <p className="mt-4 text-sm text-red-400">{error}</p>}
        <button type="submit" className={cn(btn.primary, "mt-6 w-full")} disabled={busy}>
          {busy && <Loader2 className="size-4 animate-spin" />} Sign in
        </button>
        <Link to="/" className="mt-6 block text-center text-xs text-neutral-500 hover:text-white">
          Back to the site
        </Link>
      </form>
    </div>
  );
}

function NotAdmin({ email }: { email?: string }) {
  return (
    <div className="mx-auto max-w-lg px-6 py-24">
      <Logo />
      <h1 className="mt-10 text-2xl font-semibold text-white">No admin access</h1>
      <p className="mt-4 text-sm leading-relaxed text-neutral-400">
        {displayName(email)} is signed in but is not on the list of site admins. Add the account to the admins table in Supabase, then sign in again.
      </p>
      <button type="button" className={cn(btn.ghost, "mt-8")} onClick={() => supabase?.auth.signOut()}>
        Sign out
      </button>
    </div>
  );
}

function Shell({ email }: { email?: string }) {
  const [dirty, setDirty] = useState(false);
  const [menu, setMenu] = useState(false);
  const navigate = useNavigate();

  const guard = (e: React.MouseEvent) => {
    if (dirty && !window.confirm("You have unsaved changes on this page. Leave without saving?")) e.preventDefault();
    else setMenu(false);
  };

  const nav = (
    <nav className="flex flex-col gap-0.5">
      {NAV.map((n) => (
        <NavLink
          key={n.to}
          to={n.to ? `/admin/${n.to}` : "/admin"}
          end
          onClick={guard}
          className={({ isActive }) =>
            cn("rounded-xl px-3.5 py-2.5 text-sm transition-colors", isActive ? "bg-brand text-white" : "text-neutral-400 hover:bg-white/5 hover:text-white")
          }
        >
          {n.label}
        </NavLink>
      ))}
    </nav>
  );

  return (
    <DirtyCtx.Provider value={{ dirty, setDirty }}>
      <div className="min-h-svh lg:grid lg:grid-cols-[250px_1fr]">
        <aside className="hidden border-r border-white/[0.07] lg:block">
          <div className="sticky top-0 flex h-svh flex-col p-5">
            <Link to="/admin" className="px-2 py-3">
              <Logo />
            </Link>
            <div className="mt-6 flex-1 overflow-y-auto">{nav}</div>
            <div className="border-t border-white/[0.07] pt-4 text-xs text-neutral-500">
              <p className="truncate px-2">Signed in as {displayName(email)}</p>
              <div className="mt-3 flex gap-2">
                <a href="#/" target="_blank" rel="noopener" className={cn(btn.ghost, "flex-1 px-3 text-xs")}>
                  View site <ExternalLink className="size-3.5" />
                </a>
                <button type="button" className={btn.icon} onClick={() => supabase?.auth.signOut().then(() => navigate("/admin"))} aria-label="Sign out">
                  <LogOut className="size-3.5" />
                </button>
              </div>
            </div>
          </div>
        </aside>

        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/[0.07] bg-black/90 px-4 py-3 backdrop-blur lg:hidden">
          <Logo />
          <button type="button" className={btn.icon} onClick={() => setMenu(!menu)} aria-label="Menu">
            {menu ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </header>
        {menu && (
          <div className="fixed inset-x-0 top-[57px] bottom-0 z-30 overflow-y-auto bg-black p-4 lg:hidden">
            {nav}
            <div className="mt-6 flex gap-2">
              <a href="#/" target="_blank" rel="noopener" className={cn(btn.ghost, "flex-1")}>
                View site <ExternalLink className="size-3.5" />
              </a>
              <button type="button" className={btn.ghost} onClick={() => supabase?.auth.signOut()}>
                Sign out
              </button>
            </div>
          </div>
        )}

        <main className="min-w-0 px-4 py-8 md:px-10 md:py-12">
          <div className="mx-auto max-w-4xl">
            <Routes>
              <Route index element={<Overview />} />
              <Route path="photos" element={<Photos />} />
              <Route path="text" element={<TextPage />} />
              <Route path="hero" element={<Hero />} />
              <Route path="publications" element={<Publications />} />
              <Route path="research" element={<Research />} />
              <Route path="events" element={<Events />} />
              <Route path="about" element={<About />} />
              <Route path="innovation" element={<Innovation />} />
              <Route path="links" element={<Links />} />
              <Route path="sections" element={<Sections />} />
              <Route path="account" element={<Account email={email} />} />
              <Route path="*" element={<Overview />} />
            </Routes>
          </div>
        </main>
      </div>
    </DirtyCtx.Provider>
  );
}

export default function AdminApp() {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [isAdmin, setIsAdmin] = useState<boolean | undefined>(undefined);

  useEffect(() => {
    document.title = "Admin | Engr. O. C. Adesoba";
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  useEffect(() => {
    if (!supabase) return;
    const recovery = sessionStorage.getItem("adesoba-recovery");
    if (recovery) {
      sessionStorage.removeItem("adesoba-recovery");
      const q = new URLSearchParams(recovery);
      const access_token = q.get("access_token");
      const refresh_token = q.get("refresh_token");
      if (access_token && refresh_token) void supabase.auth.setSession({ access_token, refresh_token });
    }
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!supabase || !session) return setIsAdmin(undefined);
    supabase
      .from("admins")
      .select("email")
      .then(({ data, error }) => setIsAdmin(!error && (data?.length ?? 0) > 0));
  }, [session]);

  if (!hasSupabase) return <NotConfigured />;
  if (session === undefined || (session && isAdmin === undefined))
    return (
      <div className="grid min-h-svh place-items-center">
        <Loader2 className="size-5 animate-spin text-neutral-500" />
      </div>
    );
  if (!session) return <SignIn />;
  if (!isAdmin) return <NotAdmin email={session.user.email} />;
  return <Shell email={session.user.email} />;
}
