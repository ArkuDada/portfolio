import styles from './SteamWidget.module.css';

/** Steam's own store box, with the current price. It cuts off the title below about 335px wide. */
export default function SteamWidget({ appId, title }: { appId: number; title: string }) {
  return (
    <iframe
      className={styles.widget}
      src={`https://store.steampowered.com/widget/${appId}/`}
      title={title}
      height={190}
      loading="lazy"
    />
  );
}
