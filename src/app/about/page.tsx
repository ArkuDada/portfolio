import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { asset } from '@/lib/asset';
import styles from './about.module.css';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Gameplay programmer and technical designer. BS in Computer Science and Game Design from DigiPen Institute of Technology.',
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
              I studied Computer Science and Game Design at DigiPen Institute
              of Technology (Class of 2025). I&apos;m a programmer who likes
              working on design problems, and most of my projects sit between
              the two.
            </p>
            <p>
              I led Anonymized, which won GGJ 2026 in Bangkok and is now on
              Steam, and I wrote all of its code. I&apos;ve also worked on
              networked VR multiplayer, a custom C++ engine, a ghost companion
              AI in Unreal Engine 5, and editor tools for the designers on
              those teams. I care how a system feels to <em>work with</em>,
              not only how it feels to play.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <section className={styles.section}>
            <h2>Education</h2>
            <div className={styles.card}>
              <h3>DigiPen Institute of Technology</h3>
              <p className={styles.cardMeta}>
                BS in Computer Science and Game Design, Class of April 2025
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
              Outside of work I collect board games and host game nights with
              friends. A lot of how I think about game systems comes from
              board games.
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
