import type { Metadata, Viewport } from 'next';
import { Karantina, Assistant } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
import TransitionProvider from '@/components/Transition';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

// Display: Karantina (OFL) — licensed stand-in for Emerald's commercial "Mikmoret". Body: Assistant (OFL).
const karantina = Karantina({ subsets: ['hebrew', 'latin'], weight: ['300', '400', '700'], variable: '--f-karantina', display: 'swap' });
const assistant = Assistant({ subsets: ['hebrew', 'latin'], variable: '--f-assistant', display: 'swap' }); // variable font: same rendering, one file per subset

export const metadata: Metadata = {
  metadataBase: new URL('https://eshkar.co.il'),
  title: { default: 'אשכר נדל״ן | בתים שנשארים — יזמות ובנייה מאז 1994', template: '%s | אשכר נדל״ן' },
  description: 'אשכר נדל״ן — חברת יזמות ובנייה מאז 1994. מגורים, התחדשות עירונית ומבני ציבור בשרון ובמרכז. (פרויקט קונספט לתיק עבודות)',
  icons: { icon: '/images/brand/icon.svg' },
  openGraph: { locale: 'he_IL', type: 'website', siteName: 'אשכר נדל״ן' },
};

export const viewport: Viewport = { themeColor: '#2c2f35', width: 'device-width', initialScale: 1 };

const motionBoot = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion');if(sessionStorage.getItem('eshkar:seen'))document.documentElement.classList.add('seen')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" className={`${karantina.variable} ${assistant.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBoot }} />
        <link rel="preload" href="/images/brand/logo-white.svg" as="image" />
      </head>
      <body>
        <a href="#main" className="skip-link">דילוג לתוכן</a>
        <SmoothScroll>
          <TransitionProvider>
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </TransitionProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
