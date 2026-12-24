import type { Metadata } from 'next';
import { asset } from './asset';

/** Link previews need full addresses. The deploy workflow sets this from the Pages settings. */
export const siteOrigin = process.env.NEXT_PUBLIC_SITE_ORIGIN!;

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
