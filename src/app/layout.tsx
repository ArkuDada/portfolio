import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Pada Cherdchoothai — Gameplay Programmer & Technical Designer',
    template: '%s — Pada Cherdchoothai',
  },
  description:
    'Portfolio of Pada Cherdchoothai, a gameplay programmer and technical designer specializing in game systems, custom engines, networking, and tools.',
  keywords: [
    'gameplay programmer',
    'technical designer',
    'game developer',
    'Unreal Engine',
    'Unity',
    'C++',
    'portfolio',
  ],
  openGraph: {
    title: 'Pada Cherdchoothai — Gameplay Programmer & Technical Designer',
    description:
      'Games across Unity, Unreal Engine 5, and a custom C++ engine, including an award-winning Steam release.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
