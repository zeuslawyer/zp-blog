import Link from 'next/link';

const navLinks = [
  { name: 'home', href: '/' },
  { name: 'writing', href: '/writing' },
  { name: 'content', href: '/content' },
  { name: 'podcasts', href: '/podcast' },
];

/** The site's page links. Shared by the header and the footer so both always match. */
export function SiteNav() {
  return (
    <nav className="flex justify-center space-x-4 tracking-tight">
      {navLinks.map((link) => (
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
