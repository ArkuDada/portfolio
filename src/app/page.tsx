import Link from 'next/link';
import Entrances from '@/components/Entrances';
import GameTrack from '@/components/GameTrack';
import ProjectImage from '@/components/ProjectImage';
import SocialLinks from '@/components/SocialLinks';
import { inColour, projects } from '@/data/projects';
import { asset } from '@/lib/asset';
import styles from './page.module.css';

const stops = [
  { id: 'top', label: 'Hello', color: '#dcddff' },
  ...projects.map(({ slug, title, color }) => ({ id: slug, label: title, color })),
];

export default function Home() {
  return (
    <main>
      <Entrances />
      <GameTrack stops={stops} />
      <section id="top" className={styles.intro}>
        <div>
          <h1>
            Hello, I&apos;m <span className={styles.da}>Da</span>.
          </h1>
          <p>
            I&apos;m a gameplay programmer working in Unity (C#) and Unreal
            Engine 5 (C++). I write game systems, and I build the tools that let
            designers change things without touching code.
          </p>
          <p>
            I was project lead and the only programmer on Anonymized. It won
            first place at the Bangkok site of Global Game Jam 2026 and came out{' '}
            <a href="https://store.steampowered.com/app/4548240/Anonymized/">on Steam</a> in October.
          </p>
          <p>
            I&apos;m in Vancouver, studying for a Master of Digital Media until
            March 2028. I&apos;m available for co-op, internship or full-time
            roles from September 2027.
          </p>
          <SocialLinks />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset('/images/da.jpg')}
          alt="Da at the Anonymized booth"
          width={1200}
          height={1200}
        />
      </section>

      {projects.map((project, i) => {
        const href = `/projects/${project.slug}/`;
        const { steam } = project;
        const store = steam && `https://store.steampowered.com/app/${steam.appId}/`;
        return (
          <article
            key={project.slug}
            id={project.slug}
            data-enter={project.slug}
            className={`in-colour ${styles.game}`}
            style={inColour(project)}
          >
            {steam && (
              <a href={store} className={styles.banner}>
                <ProjectImage figure={steam.banner} eager />
              </a>
            )}
            {/* The heading links to the same page, so keyboards and screen readers skip this one */}
            <Link href={href} className={styles.still} tabIndex={-1} aria-hidden="true">
              <ProjectImage figure={project.still} eager={i === 0} />
              <video data-clip muted loop playsInline preload="none" src={asset(`/videos/clips/${project.slug}.mp4`)} />
            </Link>
            <div className={styles.text}>
              <h2>
                <Link href={href}>{project.title}</Link> {!steam && <span>{project.year}</span>}
              </h2>
              {steam && (
                <p className={styles.released}>
                  Released <a href={store}>on Steam</a>, {steam.released}
                </p>
              )}
              <p>{project.summary}</p>
              <p>{project.credit}</p>
              {project.award && <p>{project.award}</p>}
              {steam && (
                <iframe
                  className={styles.widget}
                  src={`https://store.steampowered.com/widget/${steam.appId}/`}
                  title={`Buy ${project.title} on Steam`}
                  height={190}
                  loading="lazy"
                />
              )}
              <ul className="links">
                <li>
                  <Link href={href}>{project.more}</Link>
                </li>
                {project.links
                  .filter((link) => !store || !link.url.startsWith(store))
                  .map((link) => (
                    <li key={link.url}>
                      <a href={link.url}>{link.label}</a>
                    </li>
                  ))}
              </ul>
            </div>
          </article>
        );
      })}
    </main>
  );
}
