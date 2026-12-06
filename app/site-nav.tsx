import Link from 'next/link';

/**
 * Site links shown in the shared header and footer on every page.
 * Takes no props. Returns a <nav> with "home" (/) and "writing" (/writing, the list of all posts) and
 * "speaking" (/speaking, talks and DevX content).
 */
export function SiteNav() {
  const links = [
    { name: 'home', href: '/' },
    { name: 'writing', href: '/writing' },
    { name: 'speaking', href: '/speaking' }
  ];

  return (
    <nav className="flex justify-center space-x-4 tracking-tight">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-muted hover:text-link transition-colors duration-200"
        >
          {link.name}
        </Link>
      ))}
    </nav>
  );
}
