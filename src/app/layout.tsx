import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';
import './motion.css';

const description =
  'Games by Pada “Da” Cherdchoothai, Gameplay Programmer and Technical Designer. Unity, Unreal Engine 5 and custom C++.';

export const metadata: Metadata = {
  title: {
    default: 'Pada Cherdchoothai, Gameplay Programmer and Technical Designer',
    template: '%s | Pada Cherdchoothai',
  },
  description,
  openGraph: {
    title: 'Pada Cherdchoothai, Gameplay Programmer and Technical Designer',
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
