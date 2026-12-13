import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { asset } from '@/lib/asset';
import styles from './about.module.css';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Design-focused computer scientist from DigiPen Institute of Technology, specializing in gameplay programming and technical design.',
};

const skills = [
  { name: 'Unreal Engine', level: 'Engine' },
  { name: 'Unity', level: 'Engine' },
  { name: 'C++', level: 'Language' },
  { name: 'C#', level: 'Language' },
  { name: 'Python', level: 'Language' },
  { name: 'Java', level: 'Language' },
  { name: 'Perforce', level: 'Tooling' },
  { name: 'Git', level: 'Tooling' },
];

export default function About() {
  return (
    <main className={styles.about}>
      <div className={styles.container}>
        <Reveal>
          <h1>
            About<span className={styles.dot}>.</span>
          </h1>

          <div className={styles.bio}>
            <p>
              I&apos;m a design-focused computer scientist with a degree in
              Computer Science and Game Design from DigiPen Institute of
              Technology (Class of 2025). I love finding practical, creative
              solutions to complex design problems.
            </p>
            <p>
              I led and solo-programmed Anonymized, a GGJ 2026 winner now on
              Steam, and I&apos;ve built networked VR multiplayer, a custom C++
              engine, AI companions in Unreal Engine 5, and the designer
              tooling that kept those teams fast. I care as
              much about how a system feels to <em>work with</em> as how it
              feels to play.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <section className={styles.section}>
            <h2>Education</h2>
            <div className={styles.card}>
              <h3>DigiPen Institute of Technology</h3>
              <p className={styles.cardMeta}>
                BS in Computer Science and Game Design — Class of April 2025
              </p>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className={styles.section}>
            <h2>Technical Skills</h2>
            <div className={styles.skills}>
              {skills.map((skill) => (
                <div key={skill.name} className={styles.skill}>
                  <span className={styles.skillName}>{skill.name}</span>
                  <span className={styles.skillLevel}>{skill.level}</span>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className={styles.section}>
            <h2>Beyond the Screen</h2>
            <p>
              Outside of work I collect and host board games with friends —
              analog game design is where a lot of my systems intuition comes
              from.
            </p>
          </section>
        </Reveal>

        <Reveal>
          <div className={styles.cta}>
            <a
              href={asset('/resume.pdf')}
              className={styles.primaryBtn}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download Resume
            </a>
            <Link href="/contact/" className={styles.secondaryBtn}>
              Get in Touch
            </Link>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
