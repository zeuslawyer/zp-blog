'use client';

import { usePathname } from 'next/navigation';
import { SiteNav } from '../site-nav';

// Wraps /writing and every /writing/<slug> post. The header nav shows on posts only:
// on /writing itself a "back to writing" link would point at the current page.
export default function WritingLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isPostPage = pathname !== '/writing';

  return (
    <>
      {isPostPage && (
        <header className="pt-8 md:pt-0">
          <SiteNav />
        </header>
      )}
      {children}
    </>
  );
}
