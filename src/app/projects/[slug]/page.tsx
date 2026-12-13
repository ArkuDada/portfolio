import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Reveal from '@/components/Reveal';
import YouTubeEmbed from '@/components/YouTubeEmbed';
import { getProject, projects } from '@/data/projects';
import { asset } from '@/lib/asset';
import styles from './project.module.css';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <main className={styles.project}>
      <div className={styles.container}>
        <Reveal>
          <Link href="/#projects" className={styles.back}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m12 19-7-7 7-7" />
              <path d="M19 12H5" />
            </svg>
            All projects
          </Link>

          <div className={styles.titleRow}>
            <h1>{project.title}</h1>
            <span className={styles.year}>{project.year}</span>
          </div>
          <p className={styles.tagline}>{project.tagline}</p>

          {project.achievement && (
            <p className={styles.achievement}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                <path d="M4 22h16" />
                <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
              </svg>
              {project.achievement}
            </p>
          )}
        </Reveal>

        <Reveal delay={80}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(project.image)}
            alt={`${project.title} artwork`}
            width={1200}
            height={675}
            className={styles.heroImage}
          />
        </Reveal>

        <Reveal>
          <div className={styles.metaGrid}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Role</span>
              <span>{project.roles.join(', ')}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Engine</span>
              <span>{project.engine}</span>
            </div>
            {(project.team || project.teamSize) && (
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Team</span>
                <span>{project.team ?? project.teamSize}</span>
              </div>
            )}
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Tech</span>
              <span>{project.technologies.join(', ')}</span>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <section className={styles.section}>
            <h2>Overview</h2>
            <p className={styles.description}>{project.description}</p>
          </section>
        </Reveal>

        <Reveal>
          <section className={styles.section}>
            <h2>Gameplay</h2>
            {project.videos && project.videos.length > 0 ? (
              <div className={styles.videos}>
                {project.videos.map((v) => (
                  <div key={v.driveId}>
                    {project.videos!.length > 1 && (
                      <h3 className={styles.videoLabel}>{v.label}</h3>
                    )}
                    <YouTubeEmbed driveId={v.driveId} title={`${project.title} ${v.label.toLowerCase()} video`} />
                  </div>
                ))}
              </div>
            ) : (
              <YouTubeEmbed videoId={project.youtubeId} title={`${project.title} gameplay video`} />
            )}
          </section>
        </Reveal>

        <Reveal>
          <section className={styles.section}>
            <h2>What I Built</h2>
            <ul className={styles.highlights}>
              {project.highlights.map((h) => (
                <li key={h.title} className={styles.highlight}>
                  <h3>{h.title}</h3>
                  <p>{h.detail}</p>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {project.links.length > 0 && (
          <Reveal>
            <div className={styles.links}>
              {project.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.linkBtn}
                >
                  {link.label}
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M15 3h6v6" />
                    <path d="M10 14 21 3" />
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  </svg>
                </a>
              ))}
            </div>
          </Reveal>
        )}

        <Reveal>
          <div className={styles.nextProject}>
            <span className={styles.metaLabel}>Next project</span>
            <Link href={`/projects/${next.slug}/`}>
              {next.title} →
            </Link>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
