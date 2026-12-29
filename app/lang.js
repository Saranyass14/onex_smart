'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { content, languages } from './content';
const Ctx = createContext(null);
const known = languages.map(([code]) => code);
export function LangProvider({ children }) {
  const [lang, setLangState] = useState('en');
  useEffect(() => { try { const s = localStorage.getItem('lang'); if (known.includes(s)) setLangState(s); } catch {} }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = (code) => { if (!known.includes(code)) return; setLangState(code); try { localStorage.setItem('lang', code); } catch {} };
  return <Ctx.Provider value={{ lang, setLang, t: content[lang] }}>{children}</Ctx.Provider>;
}
export const useLang = () => useContext(Ctx);
