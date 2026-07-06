import styles from './YouTubeEmbed.module.css';

interface YouTubeEmbedProps {
  videoId?: string;
  title: string;
}

/**
 * Renders an unlisted/private YouTube embed when a videoId is set,
 * otherwise a "trailer coming soon" placeholder that reserves space
 * (no layout shift when the video is added later).
 */
export default function YouTubeEmbed({ videoId, title }: YouTubeEmbedProps) {
  if (!videoId) {
    return (
      <div className={styles.placeholder} role="note">
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="6 3 20 12 6 21 6 3" />
        </svg>
        <p>Gameplay video coming soon</p>
      </div>
    );
  }

  return (
    <div className={styles.frame}>
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
}
