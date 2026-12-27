import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Entrances from '@/components/Entrances';
import ProjectImage from '@/components/ProjectImage';
import Sections from '@/components/Sections';
import SteamWidget from '@/components/SteamWidget';
import YouTubeEmbed from '@/components/YouTubeEmbed';
import { devlogOf } from '@/data/devlog';
import { getProject, inColour, projects } from '@/data/projects';
import { asset } from '@/lib/asset';
import { pageMetadata } from '@/lib/metadata';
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
  return pageMetadata({
    title: project.title,
    description: project.summary,
    image: `/images/projects/${project.still.src}`,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const devlog = devlogOf(project.slug);

  return (
    <main>
      <Entrances />
      <div className={`in-colour ${styles.top}`} style={inColour(project)}>
        <div className={styles.facts}>
          <h1>{project.title}</h1>
          <p>{project.year}</p>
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
            <ProjectImage figure={project.still} eager />
          )}
          {project.steam && (
            <div className={styles.steam}>
              <SteamWidget appId={project.steam.appId} title={`Buy ${project.title} on Steam`} />
              <SteamWidget appId={project.steam.demoAppId} title={`Free ${project.title} demo on Steam`} />
            </div>
          )}
        </div>
      </div>

      <Sections sections={project.sections} slug={project.slug} />

      {devlog.length > 0 && (
        <section className={styles.section}>
          <div className={styles.text}>
            <h2>Devlog</h2>
            {devlog.map((entry) => (
              <p key={entry.slug}>
                <Link href={`/projects/${project.slug}/devlog/${entry.slug}/`}>{entry.title}</Link>
                <br />
                {entry.summary}
              </p>
            ))}
          </div>
        </section>
      )}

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
        className={`in-colour ${styles.next}`}
        style={inColour(next)}
      >
        Next: {next.title}
      </Link>
    </main>
  );
}
