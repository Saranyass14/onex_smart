'use client';
import { useLang } from './lang';
import { WA, btn } from './ui';
import { phone } from './content';
import Carousel from './carousel';
export default function Home() {
  const { t } = useLang();
  return (
    <>
      <section>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-24">
          <div>
            <h1 className="text-4xl font-bold leading-tight text-white [text-shadow:0_2px_12px_rgba(0,0,0,.7)] sm:text-5xl">{t.hero.title}</h1>
            <p className="mt-5 max-w-lg text-lg text-white/85 [text-shadow:0_1px_8px_rgba(0,0,0,.7)]">{t.hero.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={WA} target="_blank" rel="noopener noreferrer" className={btn}>{t.hero.chat}</a>
              <a href={`tel:+${phone}`} className="inline-block rounded-full border-2 border-cyan px-6 py-3 font-semibold text-cyan">{t.hero.call}</a>
            </div>
          </div>
          <div className="rounded-3xl bg-ink/85 p-8 ring-1 ring-teal/30 sm:p-12"><img src="/logo.png" alt="ONEX Home Automation" className="w-full" /></div>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-4 pb-4"><div className="rounded-3xl bg-white p-4 shadow-xl sm:p-8"><Carousel /></div></div>
    </>
  );
}
