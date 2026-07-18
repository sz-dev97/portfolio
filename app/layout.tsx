import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Saad Zaib | Portfolio',
  description: 'Portfolio site for Saad Zaib, senior Laravel developer and full-stack web engineer.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-ink text-paper-text font-body">{children}</body>
    </html>
  );
}
