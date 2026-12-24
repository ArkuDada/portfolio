import type { Metadata } from 'next';
import styles from './contact.module.css';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Email Pada Cherdchoothai about a game, a job or a question.',
};

export default function Contact() {
  return (
    <main className="page">
      <h1>Contact</h1>
      <p>
        If you have a question about my games, or a job you think I&apos;d fit,
        send me an email.
      </p>
      <p className={styles.email}>
        <a href="mailto:pada.ccth@gmail.com">pada.ccth@gmail.com</a>
      </p>
      <p>
        I&apos;m also on{' '}
        <a href="https://www.linkedin.com/in/pada-cherdchoothai/">LinkedIn</a>{' '}
        and <a href="https://github.com/ArkuDada">GitHub</a>, and some of my
        games are on <a href="https://arkudada.itch.io/">itch.io</a>.
      </p>
    </main>
  );
}
