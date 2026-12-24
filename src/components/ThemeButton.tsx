'use client';

/** The theme itself is set before first paint by the script in layout.tsx; both labels are in the page and CSS shows one. */
export default function ThemeButton({ className }: { className?: string }) {
  const toggle = () => {
    const { dataset } = document.documentElement;
    dataset.theme = dataset.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('theme', dataset.theme);
    } catch {
      // Storage blocked: the choice lasts until the page is reloaded
    }
  };

  return (
    <button type="button" className={className} onClick={toggle}>
      <span className="day-only">Night mode</span>
      <span className="night-only">Day mode</span>
    </button>
  );
}
