import { asset } from '@/lib/asset';

const links = [
  { name: 'pada.ccth@gmail.com', url: 'mailto:pada.ccth@gmail.com' },
  { name: 'Résumé', url: asset('/resume.pdf') },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/pada-cherdchoothai/' },
  { name: 'GitHub', url: 'https://github.com/ArkuDada' },
  { name: 'itch.io', url: 'https://arkudada.itch.io/' },
];

export default function SocialLinks() {
  return (
    <ul className="links">
      {links.map((link) => (
        <li key={link.name}>
          <a href={link.url}>{link.name}</a>
        </li>
      ))}
    </ul>
  );
}
