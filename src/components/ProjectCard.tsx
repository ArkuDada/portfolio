import Link from 'next/link';
import type { Project } from '@/data/projects';
import { asset } from '@/lib/asset';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}/`} className={styles.card}>
      <div className={styles.imageWrapper}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(project.image)}
          alt={`${project.title} artwork`}
          width={600}
          height={340}
          loading="lazy"
          className={styles.image}
        />
      </div>
      <div className={styles.content}>
        <div className={styles.titleRow}>
          <h3>{project.title}</h3>
          <span className={styles.year}>{project.year}</span>
        </div>
        <p className={styles.tagline}>{project.tagline}</p>
        <div className={styles.tags}>
          <span className={`${styles.tag} ${styles.engineTag}`}>{project.engine}</span>
          {project.roles.map((role) => (
            <span key={role} className={styles.tag}>
              {role}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
