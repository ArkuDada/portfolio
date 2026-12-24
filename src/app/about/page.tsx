import type { Metadata } from 'next';
import { asset } from '@/lib/asset';
import { pageMetadata } from '@/lib/metadata';
import styles from './about.module.css';

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description:
    'Pada “Da” Cherdchoothai is a Master of Digital Media student in Vancouver and a DigiPen graduate in Computer Science and Game Design.',
});

export default function About() {
  return (
    <main className={`page ${styles.about}`}>
      <div>
        <h1>About me</h1>
        <p>
          My full name is Pada Cherdchoothai, Da for short. I love finding
          practical, creative solutions to complex design problems.
        </p>
        <p>
          I live in Vancouver, where I&apos;m doing a Master of Digital Media at
          the Centre for Digital Media. Before that I finished two degrees in
          2025: a BS in Computer Science and Game Design at DigiPen Institute of
          Technology, and a BS in Creative Technology and Game Engineering at
          King Mongkut&apos;s University of Technology Thonburi.
        </p>
        <p>
          I&apos;m available for co-op, internship or full-time roles from
          September 2027.
        </p>
        <p>
          I worked at Notero as a Unity developer twice. In 2022 I built gameplay
          for Piano Adventure, and in 2024 I did networking and the iOS and
          Android releases for Melody. I&apos;ve also taught: Unity to high
          school students at Roong Aroon International School in 2023, and C# as
          a teaching assistant at DigiPen in 2024.
        </p>
        <p>
          Most of my games are made in Unity with C#. Unpuzzled Business is
          Unreal Engine 5, and Will O&apos; Witch is C++ on a custom engine. I
          also use Python, Java, Git, Perforce, SVN, FMOD and GitHub Actions.
        </p>
        <p>
          In my spare time I look for new board games to add to my collection and
          host board game nights with my friends.
        </p>
        <p>
          <a href={asset('/resume.pdf')}>My résumé (PDF)</a>
        </p>
      </div>
      <div className={styles.photos}>
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset('/images/da-digipen.jpg')}
            alt="Da in a graduation gown holding a diploma, next to a red wall that says DigiPen, home of the Dragons"
            width={1200}
            height={1500}
          />
          <figcaption>Graduating from DigiPen, 2025</figcaption>
        </figure>
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset('/images/da-stage.jpg')}
            alt="Da on stage with a microphone, next to a big screen showing the blue rat from Anonymized"
            width={1200}
            height={1500}
          />
          <figcaption>Presenting Anonymized at the Rising Star Awards, 2026</figcaption>
        </figure>
      </div>
    </main>
  );
}
