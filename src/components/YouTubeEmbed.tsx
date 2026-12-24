import styles from './YouTubeEmbed.module.css';

export default function YouTubeEmbed({ videoId, title }: { videoId: string; title: string }) {
  return (
    <iframe
      className={styles.frame}
      src={`https://www.youtube-nocookie.com/embed/${videoId}`}
      title={title}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
      loading="lazy"
    />
  );
}
