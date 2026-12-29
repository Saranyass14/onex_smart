import './globals.css';
import { LangProvider } from './lang';
import { Header, Footer, WhatsAppButton } from './ui';
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };
export const metadata = { title: 'ONEX Home Automation | Trichy', description: 'Home automation, CCTV, HVAC and AC, electrical and plumbing services in Trichy.' };
export default function RootLayout({ children }) {
  return (
    <html lang="en"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anek+Tamil:wght@400;600;700&family=Noto+Sans+Kannada:wght@400;600;700&family=Noto+Sans+Malayalam:wght@400;600;700&family=Noto+Sans+Devanagari:wght@400;600;700&display=swap" /></head>
    <body className="font-sans leading-relaxed"><LangProvider><Header />{children}<Footer /><WhatsAppButton /></LangProvider></body></html>
  );
}
