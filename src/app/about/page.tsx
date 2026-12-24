import type { Metadata } from 'next';
import ProjectImage from '@/components/ProjectImage';
import styles from './about.module.css';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Pada “Da” Cherdchoothai studied computer science and game design at DigiPen Institute of Technology.',
};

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
          I have a BS in Computer Science and Game Design from DigiPen Institute
          of Technology, class of April 2025.
        </p>
        <p>
          Most of my games are made in Unity with C#. Unpuzzled Business is
          Unreal Engine 5, and Will O&apos; Witch is C++ on a custom engine. I
          also use Python, Java and Git.
        </p>
        <p>
          In my spare time I look for new board games to add to my collection and
          host board game nights with my friends.
        </p>
      </div>
      <figure>
        <ProjectImage
          eager
          figure={{
            src: 'anonymized-tgf.jpg',
            width: 726,
            height: 408,
            alt: 'Four people standing at the Anonymized booth',
          }}
        />
        <figcaption>The Anonymized team at Thailand Game Festival 2026</figcaption>
      </figure>
    </main>
  );
}
