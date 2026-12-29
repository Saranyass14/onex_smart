'use client';
import { useLang } from '../lang';
import { Page, WA, btn } from '../ui';
import { phone, phoneText, email } from '../content';
export default function Contact() {
  const { t } = useLang();
  const c = t.contact;
  const rows = [[c.call, <a key="a" href={`tel:+${phone}`}>{phoneText}</a>], [c.mail, <a key="b" href={`mailto:${email}`} className="break-all">{email}</a>], [c.address, t.footer.address]];
  return (<Page title={c.title}><dl className="divide-y divide-blue/15 rounded-2xl bg-mist px-6">
    {rows.map(([k, v]) => (<div key={k} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr]"><dt className="font-semibold text-blue">{k}</dt><dd>{v}</dd></div>))}</dl>
    <a href={WA} target="_blank" rel="noopener noreferrer" className={`${btn} mt-6`}>{c.chat}</a></Page>);
}
