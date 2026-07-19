import type { Metadata } from 'next';
import { Fraunces, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';

const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-display', display: 'swap', weight: ['400', '600', '700'] });
const inter = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap', weight: ['400', '500', '600', '700'] });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap', weight: ['400', '600'] });

export const metadata: Metadata = {
  title: 'Saad Zaib | Portfolio',
  description: 'Portfolio site for Saad Zaib, senior Laravel developer and full-stack web engineer.',
  metadataBase: new URL('https://saadzaib.com'),
  openGraph: {
    title: 'Saad Zaib | Portfolio',
    description: 'Portfolio site for Saad Zaib, senior Laravel developer and full-stack web engineer.',
    url: 'https://saadzaib.com',
    siteName: 'Saad Zaib Portfolio',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen bg-ink text-paper-text font-body">
        <Header />
        <main className="pt-24 md:pt-32">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
