import Link from 'next/link';

/**
 * Site links shown in the shared header and footer on every page.
 * Takes no props. Returns a <nav> with "home" (/), "writing" (/writing, the list of all posts),
 * "content" (/content, talks and DevX content) and "podcasts" (/podcast).
 */
export function SiteNav() {
  const links = [
    { name: 'home', href: '/' },
    { name: 'writing', href: '/writing' },
    { name: 'content', href: '/content' },
    { name: 'podcasts', href: '/podcast' }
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
