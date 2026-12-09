import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { ThemeProvider } from 'next-themes';
import { FaXTwitter, FaYoutube, FaLinkedinIn, FaGithub } from 'react-icons/fa6';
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
    <header className="max-w-[60ch] mx-auto w-full flex items-center justify-end pt-8 md:pt-0 mb-8 tracking-tight">
      <div className="flex items-center gap-4">
        <SiteNav />
        <ThemeToggle />
      </div>
    </header>
  );
}

function Footer() {
  const links = [
    { name: 'X', url: 'https://x.com/zubinpratap', Icon: FaXTwitter },
    { name: 'YouTube', url: 'https://www.youtube.com/@zubinpratap', Icon: FaYoutube },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/zubinpratap', Icon: FaLinkedinIn },
    { name: 'GitHub', url: 'https://github.com/zeuslawyer', Icon: FaGithub }
  ];

  return (
    <footer className="max-w-[60ch] mx-auto w-full mt-16 pt-8 border-t border-hairline text-center space-y-2">
      <SiteNav />
      <div className="flex justify-center space-x-5">
        {links.map(({ name, url, Icon }) => (
          <a
            key={name}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            className="text-muted hover:text-link transition-colors duration-200"
          >
            <Icon size={20} aria-hidden="true" />
          </a>
        ))}
      </div>
    </footer>
  );
}
