import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Entrances from '@/components/Entrances';
import ProjectImage from '@/components/ProjectImage';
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
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <main>
      <Entrances />
      <div className={styles.top} style={{ background: project.color, color: project.ink }}>
        <div className={styles.title}>
          <h1>{project.title}</h1>
          <p>{project.year}</p>
        </div>
        <div className={styles.facts}>
          <p>{project.summary}</p>
          <p>{project.credit}</p>
          {project.award && <p>{project.award}</p>}
          {project.links.length > 0 && (
            <ul className="links">
              {project.links.map((link) => (
                <li key={link.url}>
                  <a href={link.url}>{link.label}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
        {(project.video || project.still) && (
          <div className={styles.media}>
            {project.video ? (
              <video
                controls
                playsInline
                preload="none"
                width={1280}
                height={720}
                poster={asset(`/images/projects/${project.slug}-title.jpg`)}
                src={asset(`/videos/${project.slug}.mp4`)}
                aria-label={`${project.title} video`}
              />
            ) : (
              <ProjectImage figure={project.still!} eager />
            )}
          </div>
        )}
      </div>

      {project.sections.map((section, i) => (
        <section key={section.heading ?? i} className={styles.section}>
          <div className={styles.text}>
            {section.heading && <h2>{section.heading}</h2>}
            {section.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {section.figures && (
            <div className={styles.figures}>
              {section.figures.map((figure) => (
                <figure key={figure.src} data-enter={project.slug}>
                  <ProjectImage figure={figure} />
                  {figure.caption && <figcaption>{figure.caption}</figcaption>}
                </figure>
              ))}
            </div>
          )}
        </section>
      ))}

      {project.secondVideo && (
        <section className={styles.section}>
          <h2>{project.secondVideo}</h2>
          <video
            controls
            playsInline
            preload="none"
            width={1280}
            height={720}
            poster={asset(`/images/projects/${project.slug}-2.jpg`)}
            src={asset(`/videos/${project.slug}-2.mp4`)}
            aria-label={`${project.title}: ${project.secondVideo}`}
          />
        </section>
      )}

      {project.youtubeId && (
        <section className={styles.section}>
          <h2>Gameplay</h2>
          <YouTubeEmbed videoId={project.youtubeId} title={`${project.title} gameplay`} />
        </section>
      )}

      <Link
        href={`/projects/${next.slug}/`}
        className={styles.next}
        style={{ background: next.color, color: next.ink }}
      >
        Next: {next.title}
      </Link>
    </main>
  );
}
