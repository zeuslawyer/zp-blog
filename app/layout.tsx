import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SiteNav } from './site-nav';

// Inter is a fallback after the Apple system fonts; see --font-sans in globals.css.
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL('https://zp-blog.vercel.app'),
  alternates: {
    canonical: '/'
  },
  title: {
    default: 'Zubin Pratap',
    template: '%s | Zubin Pratap'
  },
  description: 'Ex-lawyer, ex-Google engineer. I write about code, AI engineering, and changing careers into tech.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable}`}>
      <body className="antialiased">
        <div className="min-h-screen flex flex-col justify-between pt-0 md:pt-8 p-8">
          <main className="max-w-[60ch] mx-auto w-full space-y-8">
            {children}
          </main>
          <Footer />
          <Analytics />
        </div>
      </body>
    </html>
  );
}

function Footer() {
  const links = [
    { name: '@zubinpratap', url: 'https://x.com/zubinpratap' },
    { name: 'youtube', url: 'https://www.youtube.com/@zubinpratap' },
    { name: 'linkedin', url: 'https://www.linkedin.com/in/zubinpratap' },
    { name: 'github', url: 'https://github.com/zeuslawyer' }
  ];

  return (
    <footer className="mt-16 pt-8 border-t border-hairline text-center space-y-2">
      <SiteNav />
      <div className="flex justify-center space-x-4 tracking-tight">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-link transition-colors duration-200"
          >
            {link.name}
          </a>
        ))}
      </div>
    </footer>
  );
}
