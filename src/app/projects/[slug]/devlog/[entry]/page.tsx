import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Entrances from '@/components/Entrances';
import Sections from '@/components/Sections';
import { devlog, devlogOf } from '@/data/devlog';
import { getProject, inColour } from '@/data/projects';
import { pageMetadata } from '@/lib/metadata';
import styles from '../../project.module.css';

interface Props {
  params: Promise<{ slug: string; entry: string }>;
}

const find = async ({ params }: Props) => {
  const { slug, entry } = await params;
  return devlogOf(slug).find((e) => e.slug === entry);
};

export function generateStaticParams() {
  return devlog.map(({ project, slug }) => ({ slug: project, entry: slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const entry = await find(props);
  if (!entry) return {};
  return pageMetadata({
    title: entry.title,
    description: entry.summary,
    image: `/images/projects/${getProject(entry.project)!.still.src}`,
  });
}

export default async function DevlogPage(props: Props) {
  const entry = await find(props);
  if (!entry) notFound();

  const project = getProject(entry.project)!;
  const next = devlogOf(entry.project)[devlogOf(entry.project).indexOf(entry) + 1];

  return (
    <main>
      <Entrances />
      <div className={`in-colour ${styles.top}`} style={inColour(project)}>
        <h1>{entry.title}</h1>
        <div className={styles.facts}>
          <p>{entry.summary}</p>
          <p>
            <Link href={`/projects/${project.slug}/`}>{project.title}</Link> devlog. Built {entry.built}.
          </p>
        </div>
      </div>

      <Sections sections={entry.sections} slug={project.slug} />

      <Link
        href={next ? `/projects/${project.slug}/devlog/${next.slug}/` : `/projects/${project.slug}/`}
        className={`in-colour ${styles.next}`}
        style={inColour(project)}
      >
        {next ? `Next: ${next.title}` : `Back to ${project.title}`}
      </Link>
    </main>
  );
}
