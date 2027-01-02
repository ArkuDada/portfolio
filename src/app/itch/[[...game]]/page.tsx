import type { Metadata } from 'next';
import { itchGames, itchProfile } from '@/data/itch';

// GitHub Pages can't send real redirects, so each short link is a page that forwards at once.
type Props = { params: Promise<{ game?: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ game: [] }, ...Object.keys(itchGames).map((name) => ({ game: [name] }))];
}

async function target({ params }: Props) {
  const { game } = await params;
  return game?.length ? itchGames[game[0]] : itchProfile;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  return {
    title: 'itch.io',
    robots: { index: false },
    alternates: { canonical: await target(props) },
  };
}

export default async function ItchRedirect(props: Props) {
  const url = await target(props);
  return (
    <main className="page">
      <meta httpEquiv="refresh" content={`0; url=${url}`} />
      <p>
        Opening <a href={url}>{url.replace('https://', '')}</a>
      </p>
    </main>
  );
}
