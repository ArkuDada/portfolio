import type { Metadata } from 'next';
import { asset } from '@/lib/asset';
import { pageMetadata } from '@/lib/metadata';
import styles from './contact.module.css';

export const metadata: Metadata = pageMetadata({
  title: 'Contact',
  description: 'Email Pada Cherdchoothai about a game, a job or a question.',
});

export default function Contact() {
  return (
    <main className={`page ${styles.contact}`}>
      <div>
        <h1>Contact</h1>
        <p>
          If you have a question about my games, or a job you think I&apos;d fit,
          send me an email. I&apos;m in Vancouver, and I&apos;m available for
          co-op, internship or full-time roles from September 2027.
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
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset('/images/da-portrait.jpg')}
        alt="Portrait of Da in a red hoodie and dark blazer"
        width={1600}
        height={1066}
      />
    </main>
  );
}
