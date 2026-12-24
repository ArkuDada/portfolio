'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeButton from './ThemeButton';
import styles from './Header.module.css';

const links = [
  { href: '/', label: 'Games' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.name}>
        Pada Cherdchoothai
      </Link>
      <nav aria-label="Main">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={
              pathname.replace(/\/?$/, '/') === link.href
                ? 'page'
                : link.href === '/' && pathname.startsWith('/projects/')
                  ? 'true'
                  : undefined
            }
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <ThemeButton />
    </header>
  );
}
