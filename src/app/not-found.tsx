import Link from 'next/link';

export default function NotFound() {
  return (
    <main
      style={{
        padding: '6rem 1.5rem',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
      }}
    >
      <h1>
        404<span style={{ color: 'var(--color-accent)' }}>.</span>
      </h1>
      <p>That page respawned somewhere else.</p>
      <Link href="/">← Back to home</Link>
    </main>
  );
}
