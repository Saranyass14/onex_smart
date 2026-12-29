'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useLang } from './lang';
import { services, languages, phone, phoneText, email } from './content';

export const WA = `https://wa.me/${phone}?text=${encodeURIComponent('Hello ONEX, I need details about your services.')}`;
export const btn = 'inline-block rounded-full bg-gradient-to-r from-blue to-teal px-6 py-3 font-semibold text-ink';
export const btn2 = 'inline-block rounded-full border-2 border-blue px-6 py-3 font-semibold text-blue';

function Dropdown({ label, items }) {
  return (
    <div className="group relative">
      <button className="px-2 py-2 hover:text-blue xl:px-3">{label} ▾</button>
      <div className="invisible absolute left-0 top-full z-20 pt-2 group-focus-within:visible group-hover:visible">
        <div className="min-w-56 rounded-lg bg-white p-2 text-navy shadow-xl ring-1 ring-blue/20">
          {items.map(([href, text]) => (<Link key={href} href={href} className="block rounded px-3 py-2 hover:bg-mist hover:text-blue">{text}</Link>))}
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const { lang, setLang, t } = useLang();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const svc = services.map((s) => [`/services/${s.slug}/`, s[lang].name]);
  const con = [['/profile/', t.nav.profile], ['/contact/', t.nav.contactPage]];
  const langBtn = (
    <select value={lang} onChange={(e) => setLang(e.target.value)} aria-label="Language" className="rounded-full border border-navy bg-white px-3 py-1 text-navy">
      {languages.map(([code, label]) => <option key={code} value={code}>{label}</option>)}
    </select>
  );
  return (
    <header className="sticky top-0 z-30 border-b border-navy/10 bg-white text-navy shadow-md" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
        <Link href="/"><img src="/logo-navy.png" alt="ONEX Home Automation" className="h-14 w-auto" /></Link>
        <nav key={path} className="hidden items-center gap-1 xl:flex">
          <Link href="/" className="px-2 py-2 hover:text-blue xl:px-3">{t.nav.home}</Link>
          <Link href="/about/" className="px-2 py-2 hover:text-blue xl:px-3">{t.nav.about}</Link>
          <Dropdown label={t.nav.services} items={svc} />
          <Link href="/ro-system/" className="px-2 py-2 hover:text-blue xl:px-3">{t.nav.ro}</Link>
          <Dropdown label={t.nav.contact} items={con} />
          <span className="ml-2">{langBtn}</span>
        </nav>
        <div className="flex items-center gap-2 xl:hidden">{langBtn}
          <button onClick={() => setOpen(!open)} aria-label={t.nav.menu} aria-expanded={open} className="rounded border border-navy/40 px-3 py-1 text-navy">☰</button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-navy/10 bg-white px-4 pb-4 text-navy xl:hidden">
          {[['/', t.nav.home], ['/about/', t.nav.about]].map(([h, x]) => <Link key={h} href={h} className="block py-2">{x}</Link>)}
          <p className="pt-2 text-blue">{t.nav.services}</p>
          {svc.map(([h, x]) => <Link key={h} href={h} className="block py-1.5 pl-4">{x}</Link>)}
          <Link href="/ro-system/" className="block pt-3 text-blue">{t.nav.ro}</Link>
          <p className="pt-2 text-blue">{t.nav.contact}</p>
          {con.map(([h, x]) => <Link key={h} href={h} className="block py-1.5 pl-4">{x}</Link>)}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const { lang, t } = useLang();
  return (
    <footer className="mt-16 bg-ink px-4 pb-24 pt-10 text-white/80">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        <div><img src="/logo.png" alt="ONEX Home Automation" className="h-14 w-auto" /><p className="mt-3">{t.footer.branch}</p></div>
        <div><h2 className="mb-2 font-semibold text-teal">{t.footer.links}</h2>
          <Link href="/" className="block py-0.5 hover:text-cyan">{t.nav.home}</Link>
          <Link href="/about/" className="block py-0.5 hover:text-cyan">{t.nav.about}</Link>
          {services.map((s) => <Link key={s.slug} href={`/services/${s.slug}/`} className="block py-0.5 hover:text-cyan">{s[lang].name}</Link>)}
          <Link href="/ro-system/" className="block py-0.5 hover:text-cyan">{t.nav.ro}</Link>
          <Link href="/contact/" className="block py-0.5 hover:text-cyan">{t.nav.contactPage}</Link>
        </div>
        <div><h2 className="mb-2 font-semibold text-teal">{t.footer.contact}</h2>
          <p><a href={`tel:+${phone}`} className="hover:text-cyan">{phoneText}</a></p>
          <p><a href={`mailto:${email}`} className="break-all hover:text-cyan">{email}</a></p>
          <p className="mt-2">{t.footer.address}</p>
        </div>
      </div>
      <p className="mt-8 text-center text-sm text-white/50">© 2026 ONEX Home Automation</p>
    </footer>
  );
}

export function WhatsAppButton() {
  const { t } = useLang();
  return (
    <a href={WA} target="_blank" rel="noopener noreferrer" aria-label={t.hero.chat} style={{ bottom: 'calc(1.25rem + env(safe-area-inset-bottom))' }} className="fixed right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-teal to-cyan text-ink shadow-lg">
      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Z" /><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5" strokeLinecap="round" /></svg>
    </a>
  );
}

export function Page({ title, children }) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold text-white sm:text-4xl">{title}</h1>
      <div className="rounded-3xl bg-white p-5 shadow-xl sm:p-8">{children}</div>
    </main>
  );
}
