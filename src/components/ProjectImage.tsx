import type { Figure } from '@/data/projects';
import { asset } from '@/lib/asset';

export default function ProjectImage({ figure, eager }: { figure: Figure; eager?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(`/images/projects/${figure.src}`)}
      alt={figure.alt}
      width={figure.width}
      height={figure.height}
      loading={eager ? 'eager' : 'lazy'}
    />
  );
}
