import Link from 'next/link';

/**
 * Site links shown in the footer on every page and in the header of blog posts.
 * Takes no props. Returns a <nav> with "home" (/) and "writing" (/writing, the list of all posts).
 */
export function SiteNav() {
  const links = [
    { name: 'home', href: '/' },
    { name: 'writing', href: '/writing' }
  ];

  return (
    <nav className="flex justify-center space-x-4 tracking-tight">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-gray-400 dark:text-gray-500 hover:text-blue-500 transition-colors duration-200"
        >
          {link.name}
        </Link>
      ))}
    </nav>
  );
}
