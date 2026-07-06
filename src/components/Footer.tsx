import SocialLinks from './SocialLinks';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <SocialLinks />
        <p className={styles.copy}>
          © {new Date().getFullYear()} Pada Cherdchoothai. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
