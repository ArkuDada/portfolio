import SocialLinks from './SocialLinks';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>Pada Cherdchoothai</p>
      <SocialLinks />
    </footer>
  );
}
