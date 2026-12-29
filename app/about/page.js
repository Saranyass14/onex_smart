'use client';
import Link from 'next/link';
import { useLang } from '../lang';
import { Page, btn } from '../ui';
export default function About() {
  const { t } = useLang();
  return (<Page title={t.about.title}>{t.about.body.map((p) => <p key={p} className="mb-4 max-w-2xl text-lg">{p}</p>)}
    <Link href="/services/home-automation/" className={`${btn} mt-4`}>{t.about.more}</Link></Page>);
}
