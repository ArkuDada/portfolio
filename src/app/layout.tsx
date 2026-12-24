import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';
import './motion.css';

const description =
  'Games by Pada “Da” Cherdchoothai, gameplay programmer and technical designer. Unity, Unreal Engine 5 and custom C++.';

export const metadata: Metadata = {
  title: {
    default: 'Pada Cherdchoothai, gameplay programmer and technical designer',
    template: '%s | Pada Cherdchoothai',
  },
  description,
  openGraph: {
    title: 'Pada Cherdchoothai, gameplay programmer and technical designer',
    description,
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
