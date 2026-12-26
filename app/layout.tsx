import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { ThemeProvider } from 'next-themes';
import { FaXTwitter, FaYoutube, FaLinkedinIn, FaGithub } from 'react-icons/fa6';
import { SiteNav } from './site-nav';
import { ThemeToggle } from './theme-toggle';
import { ZubinAiBubble } from './zubin-ai-bubble';
import { ExternalLink } from './content-list';
import { SITE_NAME, SITE_URL, X_HANDLE } from './site';

// Inter is a fallback after the Apple system fonts; see --font-sans in globals.css.
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
    types: { 'application/rss+xml': '/rss.xml' },
  },
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Ex-lawyer, ex-Google engineer. I write about code, AI engineering, and changing careers into tech.',
  // Defaults for pages that are not posts. Posts set their own (see buildPostMetadata in site.ts).
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'en_US' },
  twitter: { card: 'summary', creator: X_HANDLE },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <div className="min-h-screen flex flex-col justify-between pt-0 md:pt-8 p-8">
            <Header />
            <main className="flex-1 max-w-[60ch] mx-auto w-full space-y-8">{children}</main>
            <Footer />
            <Analytics />
          </div>
          <ZubinAiBubble />
        </ThemeProvider>
      </body>
    </html>
  );
}

function Header() {
  return (
    <header className="max-w-[60ch] mx-auto w-full flex items-center justify-end gap-4 pt-8 md:pt-0 mb-8 tracking-tight">
      <SiteNav />
      <ThemeToggle />
    </header>
  );
}

const socialLinks = [
  { name: 'X', url: 'https://x.com/zubinpratap', Icon: FaXTwitter },
  { name: 'YouTube', url: 'https://www.youtube.com/@zubinpratap', Icon: FaYoutube },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/zubinpratap', Icon: FaLinkedinIn },
  { name: 'GitHub', url: 'https://github.com/zeuslawyer', Icon: FaGithub },
];

function Footer() {
  return (
    <footer className="max-w-[60ch] mx-auto w-full mt-16 pt-8 border-t border-hairline text-center space-y-2">
      <SiteNav />
      <div className="flex justify-center space-x-5">
        {socialLinks.map(({ name, url, Icon }) => (
          <ExternalLink
            key={name}
            href={url}
            aria-label={name}
            className="text-muted hover:text-link transition-colors duration-200"
          >
            <Icon size={20} aria-hidden="true" />
          </ExternalLink>
        ))}
      </div>
    </footer>
  );
}
