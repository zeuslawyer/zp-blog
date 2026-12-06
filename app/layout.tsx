import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Inter } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { ThemeProvider } from 'next-themes';
import { SiteNav } from './site-nav';
import { ThemeToggle } from './theme-toggle';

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
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <div className="min-h-screen flex flex-col justify-between pt-0 md:pt-8 p-8">
            <Header />
            <main className="flex-1 max-w-[60ch] mx-auto w-full space-y-8">
              {children}
            </main>
            <Footer />
            <Analytics />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

function Header() {
  return (
    <header className="max-w-[60ch] mx-auto w-full flex items-center justify-between pt-8 md:pt-0 mb-8 tracking-tight">
      <Link href="/" className="text-muted hover:text-fg transition-colors duration-200">
        Zubin Pratap
      </Link>
      <div className="flex items-center gap-4">
        <SiteNav />
        <ThemeToggle />
      </div>
    </header>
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
    <footer className="max-w-[60ch] mx-auto w-full mt-16 pt-8 border-t border-hairline text-center space-y-2">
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
