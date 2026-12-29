'use client';
import { useLang } from '../lang';
import { Page } from '../ui';
import { services, phone, phoneText, email } from '../content';
export default function Profile() {
  const { lang, t } = useLang();
  const p = t.profile;
  const rows = [[p.company, p.companyName], [p.branch, p.branchName], [p.services, services.map((s) => s[lang].name).join(', ')],
    [p.contact, <span key="c"><a href={`tel:+${phone}`}>{phoneText}</a><br /><a href={`mailto:${email}`} className="break-all">{email}</a><br />{t.footer.address}</span>]];
  return (<Page title={p.title}><dl className="divide-y divide-blue/15 rounded-2xl bg-mist px-6">
    {rows.map(([k, v]) => (<div key={k} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr]"><dt className="font-semibold text-blue">{k}</dt><dd>{v}</dd></div>))}</dl></Page>);
}
