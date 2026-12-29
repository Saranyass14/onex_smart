'use client';
import { useLang } from './lang';
import { Page, WA, btn } from './ui';
import { services, roService } from './content';
export default function ServiceView({ slug }) {
  const { lang, t } = useLang();
  const s = [...services, roService].find((x) => x.slug === slug)[lang];
  return (<Page title={s.name}><p className="mb-8 max-w-2xl text-lg">{s.intro}</p>
    {s.sections.map(([h, items]) => (<section key={h} className="mb-6 rounded-2xl bg-mist p-6"><h2 className="mb-2 text-xl font-semibold text-blue">{h}</h2>
      <ul className="list-disc pl-5 marker:text-teal">{items.map((i) => <li key={i}>{i}</li>)}</ul></section>))}
    <a href={WA} target="_blank" rel="noopener noreferrer" className={btn}>{t.askUs}</a></Page>);
}
