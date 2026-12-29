'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useLang } from './lang';
import { services } from './content';

// To use a real photo, put it in /public/slides and change the path here.
const images = { 'home-automation': '/slides/home-automation.svg', cctv: '/slides/cctv.svg', 'hvac-ac': '/slides/hvac-ac.svg', electrical: '/slides/electrical.svg', plumbing: '/slides/plumbing.svg' };

export default function Carousel() {
  const { lang, t } = useLang();
  const ref = useRef(null);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = services.length;
  const go = (k) => { const el = ref.current; if (el) el.scrollTo({ left: ((k + n) % n) * el.clientWidth, behavior: 'smooth' }); };

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => go(i + 1), 4500);
    return () => clearInterval(id);
  }, [i, paused]);
  useEffect(() => {
    const fix = () => { const el = ref.current; if (el) el.scrollTo({ left: i * el.clientWidth, behavior: 'auto' }); };
    window.addEventListener('resize', fix);
    return () => window.removeEventListener('resize', fix);
  }, [i]);

  const arrow = 'grid h-11 w-11 place-items-center rounded-full border-2 border-blue text-xl text-blue';
  return (
    <section className="pb-1" aria-roledescription="carousel" aria-label={t.nav.services}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onTouchStart={() => setPaused(true)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <h2 className="mb-4 text-2xl font-bold text-blue">{t.nav.services}</h2>
      <div ref={ref} onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" style={{ WebkitOverflowScrolling: 'touch' }}>
        {services.map((s) => (
          <Link key={s.slug} href={`/services/${s.slug}/`} className="block w-full shrink-0 snap-center">
            <div className="overflow-hidden rounded-2xl bg-mist ring-1 ring-blue/15 md:grid md:grid-cols-2 md:items-center">
              <img src={images[s.slug]} alt={s[lang].name} className="aspect-video w-full bg-ink object-cover" draggable="false" />
              <div className="p-5 md:p-10">
                <h3 className="text-2xl font-bold text-ink">{s[lang].name}</h3>
                <p className="mt-2 line-clamp-3 text-ink/70">{s[lang].intro}</p>
                <span className="mt-4 inline-block font-semibold text-blue">{t.carousel.view} →</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-center gap-2">
        <button onClick={() => go(i - 1)} aria-label={t.carousel.prev} className={arrow}>‹</button>
        {services.map((s, k) => (
          <button key={s.slug} onClick={() => go(k)} aria-label={s[lang].name} aria-current={k === i} className="grid h-8 w-6 place-items-center">
            <span className={`block h-3 rounded-full transition-all ${k === i ? 'w-6 bg-blue' : 'w-3 bg-blue/30'}`} />
          </button>
        ))}
        <button onClick={() => go(i + 1)} aria-label={t.carousel.next} className={arrow}>›</button>
      </div>
    </section>
  );
}
