import type { Metadata } from 'next';
import { shareImage, siteOrigin } from '@/lib/metadata';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';
import './motion.css';

const description =
  'Games by Pada “Da” Cherdchoothai, Gameplay Programmer and Technical Designer. Unity, Unreal Engine 5 and custom C++.';

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: 'Pada Cherdchoothai, Gameplay Programmer and Technical Designer',
    template: '%s | Pada Cherdchoothai',
  },
  description,
  openGraph: {
    title: 'Pada Cherdchoothai, Gameplay Programmer and Technical Designer',
    description,
    type: 'website',
    images: [shareImage('/images/projects/anonymized.jpg')],
  },
  twitter: { card: 'summary_large_image' },
};

// Runs before anything is drawn, so night mode never flashes white. First visit follows the device.
const setTheme = `var t;try{t=localStorage.getItem('theme')}catch(e){}
document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: setTheme }} />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
