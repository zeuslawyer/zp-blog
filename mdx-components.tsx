import React, { type ComponentPropsWithoutRef as Props } from 'react';
import Link from 'next/link';
import { highlight } from 'sugar-high';
import { PostDateAndArticleData } from './app/post-header';
import { Carousel } from './app/carousel';
import { ExternalLink } from './app/content-list';
import { buildAnchorId } from './app/content-sections';

// mdxRs puts "\n" text between table rows and cells. React forbids text
// directly inside <table>/<thead>/<tbody>/<tr> and reports a hydration error.
const dropWhitespaceText = (children: React.ReactNode) =>
  React.Children.toArray(children).filter(
    (child) => typeof child !== 'string' || child.trim() !== '',
  );

// mdxRs runs no rehype plugins, so headings get no ids. We build them here so
// in-post table-of-contents links like [Step 1](#step-1) can jump to them.
function flattenChildrenToText(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(flattenChildrenToText).join('');
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return flattenChildrenToText(node.props.children);
  }
  return '';
}

const linkClass = 'text-link hover:underline underline-offset-4';

const components = {
  h1: (props: Props<'h1'>) => (
    <>
      <h1 className="text-2xl font-semibold tracking-tight pt-12 mb-0" {...props} />
      <PostDateAndArticleData />
    </>
  ),
  h2: (props: Props<'h2'>) => (
    <h2
      id={buildAnchorId(flattenChildrenToText(props.children))}
      className="text-xl font-semibold tracking-tight mt-12 mb-3 scroll-mt-8"
      {...props}
    />
  ),
  h3: (props: Props<'h3'>) => (
    <h3
      id={buildAnchorId(flattenChildrenToText(props.children))}
      className="text-lg font-semibold tracking-tight mt-10 mb-3 scroll-mt-8"
      {...props}
    />
  ),
  h4: (props: Props<'h4'>) => <h4 className="font-semibold tracking-tight" {...props} />,
  p: (props: Props<'p'>) => <p className="leading-relaxed" {...props} />,
  ol: (props: Props<'ol'>) => <ol className="list-decimal pl-5 space-y-2" {...props} />,
  ul: (props: Props<'ul'>) => <ul className="list-disc pl-5 space-y-1" {...props} />,
  li: (props: Props<'li'>) => <li className="pl-1" {...props} />,
  em: (props: Props<'em'>) => <em className="font-medium" {...props} />,
  strong: (props: Props<'strong'>) => <strong className="font-semibold" {...props} />,

  // Site pages use Next's Link (no full reload); other sites open in a new tab.
  a: ({ href: rawHref, children, ...props }: Props<'a'>) => {
    // mdxRs leaves '&' in link URLs encoded as '&amp;', which breaks query strings.
    const href = rawHref?.replaceAll('&amp;', '&');

    if (href?.startsWith('/')) {
      return (
        <Link href={href} className={linkClass} {...props}>
          {children}
        </Link>
      );
    }
    if (href?.startsWith('#')) {
      return (
        <a href={href} className={linkClass} {...props}>
          {children}
        </a>
      );
    }
    return (
      <ExternalLink href={href} className={linkClass} {...props}>
        {children}
      </ExternalLink>
    );
  },

  code: ({ children, ...props }: Props<'code'>) => {
    const codeHTML = highlight(children as string);
    // biome-ignore lint/security/noDangerouslySetInnerHtml: sugar-high returns escaped HTML built from our own post text.
    return <code dangerouslySetInnerHTML={{ __html: codeHTML }} {...props} />;
  },

  table: ({ children, ...props }: Props<'table'>) => (
    <table {...props}>{dropWhitespaceText(children)}</table>
  ),
  thead: ({ children, ...props }: Props<'thead'>) => (
    <thead {...props}>{dropWhitespaceText(children)}</thead>
  ),
  tbody: ({ children, ...props }: Props<'tbody'>) => (
    <tbody {...props}>{dropWhitespaceText(children)}</tbody>
  ),
  tr: ({ children, ...props }: Props<'tr'>) => <tr {...props}>{dropWhitespaceText(children)}</tr>,

  blockquote: (props: Props<'blockquote'>) => (
    <blockquote className="ml-[0.075em] border-l-2 border-hairline pl-4 text-muted" {...props} />
  ),

  // Not used by any post yet; kept for posts with slides.
  Carousel,
};

declare global {
  type MDXProvidedComponents = typeof components;
}

export function useMDXComponents(): MDXProvidedComponents {
  return components;
}
