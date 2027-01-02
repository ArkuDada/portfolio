import SocialLinks from './SocialLinks';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© 2027 Pada Cherdchoothai. All rights reserved.</p>
      <SocialLinks />
    </footer>
  );
}
