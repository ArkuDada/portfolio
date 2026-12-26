import type { Section } from '@/data/projects';
import styles from '@/app/projects/[slug]/project.module.css';
import ProjectImage from './ProjectImage';

/** Text on the left, and pictures or code on the right. `slug` picks the scroll entrance. */
export default function Sections({ sections, slug }: { sections: Section[]; slug: string }) {
  return (
    <>
      {sections.map((section, i) => (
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
                <figure
                  key={figure.src}
                  data-enter={slug}
                  style={{ maxWidth: `${figure.width / 14}rem` }}
                >
                  <ProjectImage figure={figure} />
                  {figure.caption && <figcaption>{figure.caption}</figcaption>}
                </figure>
              ))}
            </div>
          )}
          {section.visual}
          {section.code && (
            <figure className={styles.code}>
              <figcaption>
                {section.code.url ? <a href={section.code.url}>{section.code.caption}</a> : section.code.caption}
              </figcaption>
              {/* Focusable, so a keyboard can scroll the long lines */}
              <pre tabIndex={0} aria-label={section.code.caption}>
                <code>{section.code.source}</code>
              </pre>
            </figure>
          )}
        </section>
      ))}
    </>
  );
}
