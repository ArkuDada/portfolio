import type { Metadata } from 'next';
import { asset } from './asset';

/** Link previews need full addresses. Change this when the site moves to its own domain. */
export const siteOrigin = 'https://arkudada.github.io';

export const shareImage = (path: string) => new URL(asset(path), siteOrigin).href;

/** Title and description of one page, and the title, text and picture shown when its link is shared. */
export function pageMetadata({
  title,
  description,
  image = '/images/projects/anonymized.jpg',
}: {
  title: string;
  description: string;
  image?: string;
}): Metadata {
  return {
    title,
    description,
    openGraph: {
      title: `${title} | Pada Cherdchoothai`,
      description,
      type: 'website',
      images: [shareImage(image)],
    },
  };
}
