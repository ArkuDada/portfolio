import type { Metadata } from 'next';
import Reveal from '@/components/Reveal';
import SocialLinks from '@/components/SocialLinks';
import styles from './contact.module.css';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Reach out to Pada Cherdchoothai about gameplay programming and technical design opportunities.',
};

export default function Contact() {
  return (
    <main className={styles.contact}>
      <div className={styles.container}>
        <Reveal>
          <h1>
            Get in Touch<span className={styles.dot}>.</span>
          </h1>
          <p className={styles.intro}>
            Have questions about my work, or an opportunity you think I&apos;d
            be a fit for? I&apos;d love to hear from you — I typically respond
            within 24–48 hours.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className={styles.emailCard}>
            <p className={styles.emailLabel}>The fastest way to reach me</p>
            <a href="mailto:pada.ccth@gmail.com" className={styles.emailBtn}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              pada.ccth@gmail.com
            </a>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className={styles.socialsSection}>
            <p className={styles.socialsLabel}>Or find me on</p>
            <SocialLinks />
          </div>
        </Reveal>
      </div>
    </main>
  );
}
