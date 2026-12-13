import Link from 'next/link';
import ProjectCard from '@/components/ProjectCard';
import Reveal from '@/components/Reveal';
import SocialLinks from '@/components/SocialLinks';
import { projects } from '@/data/projects';
import { asset } from '@/lib/asset';
import styles from './page.module.css';

export default function Home() {
  return (
    <main>
      <section className={styles.hero}>
        <div className="container">
          <Reveal>
            <div className={styles.heroContent}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset('/images/profile.svg')}
                alt="Pada Cherdchoothai portrait"
                width={200}
                height={200}
                className={styles.avatar}
              />
              <h1>Pada Cherdchoothai</h1>
              <p className={styles.role}>
                Gameplay Programmer <span className={styles.divider}>·</span>{' '}
                Technical Designer
              </p>
              <p className={styles.pitch}>
                I write gameplay systems and the tools designers use to build
                on them. Recently I led Anonymized, a puzzle game on Steam,
                and wrote all of its code. Before that I worked on a custom
                C++ engine and networked VR multiplayer.
              </p>
              <p className={styles.pitch}>
                Master&apos;s student open to internship, co-op and full-time
                roles from September 2027.
              </p>
              <div className={styles.actions}>
                <a href="#projects" className={styles.primaryBtn}>
                  View Projects
                </a>
                <Link href="/contact/" className={styles.secondaryBtn}>
                  Get in Touch
                </Link>
              </div>
              <SocialLinks />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="projects" className={styles.projects}>
        <div className="container">
          <Reveal>
            <h2 className={styles.sectionTitle}>
              Projects<span className={styles.titleDot}>.</span>
            </h2>
            <p className={styles.sectionSub}>
              Unity, Unreal Engine 5 and a custom C++ engine. Game jams,
              student projects and a Steam release.
            </p>
          </Reveal>
          <div className={styles.grid}>
            {projects.map((project, i) => (
              <Reveal key={project.slug} delay={Math.min(i, 2) * 80}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
