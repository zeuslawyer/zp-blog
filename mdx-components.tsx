import React, { ComponentPropsWithoutRef } from 'react';
import Link from 'next/link';
import { highlight } from 'sugar-high';
import { PostArticleJsonLd, PostDate } from './app/post-date';
import { Carousel } from './app/carousel';

// mdxRs puts "\n" text between table rows and cells. React forbids text
// directly inside <table>/<thead>/<tbody>/<tr> and reports a hydration error.
const dropWhitespaceText = (children: React.ReactNode) =>
  React.Children.toArray(children).filter(
    (child) => typeof child !== 'string' || child.trim() !== ''
  );

type HeadingProps = ComponentPropsWithoutRef<'h1'>;
type ParagraphProps = ComponentPropsWithoutRef<'p'>;
type ListProps = ComponentPropsWithoutRef<'ul'>;
type ListItemProps = ComponentPropsWithoutRef<'li'>;
type AnchorProps = ComponentPropsWithoutRef<'a'>;
type BlockquoteProps = ComponentPropsWithoutRef<'blockquote'>;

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

function buildHeadingId(children: React.ReactNode): string {
  return flattenChildrenToText(children)
    .toLowerCase()
    .replace(/ /g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

const components = {
  h1: (props: HeadingProps) => (
    <>
      <h1 className="text-2xl font-semibold tracking-tight pt-12 mb-0" {...props} />
      <PostDate />
      <PostArticleJsonLd />
    </>
  ),
  h2: (props: HeadingProps) => (
    <h2
      id={buildHeadingId(props.children)}
      className="text-xl font-semibold tracking-tight mt-12 mb-3 scroll-mt-8"
      {...props}
    />
  ),
  h3: (props: HeadingProps) => (
    <h3
      id={buildHeadingId(props.children)}
      className="text-lg font-semibold tracking-tight mt-10 mb-3 scroll-mt-8"
      {...props}
    />
  ),
  h4: (props: HeadingProps) => <h4 className="font-semibold tracking-tight" {...props} />,
  p: (props: ParagraphProps) => (
    <p className="leading-relaxed" {...props} />
  ),
  ol: (props: ListProps) => (
    <ol
      className="list-decimal pl-5 space-y-2"
      {...props}
    />
  ),
  ul: (props: ListProps) => (
    <ul
      className="list-disc pl-5 space-y-1"
      {...props}
    />
  ),
  li: (props: ListItemProps) => <li className="pl-1" {...props} />,
  em: (props: ComponentPropsWithoutRef<'em'>) => (
    <em className="font-medium" {...props} />
  ),
  strong: (props: ComponentPropsWithoutRef<'strong'>) => (
    <strong className="font-semibold" {...props} />
  ),
  a: ({ href: rawHref, children, ...props }: AnchorProps) => {
    // mdxRs leaves '&' in link URLs encoded as '&amp;', which breaks query strings.
    const href = rawHref?.replaceAll('&amp;', '&');
    const className =
      'text-link hover:underline underline-offset-4';
    if (href?.startsWith('/')) {
      return (
        <Link href={href} className={className} {...props}>
          {children}
        </Link>
      );
    }
    if (href?.startsWith('#')) {
      return (
        <a href={href} className={className} {...props}>
          {children}
        </a>
      );
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        {...props}
      >
        {children}
      </a>
    );
  },
  code: ({ children, ...props }: ComponentPropsWithoutRef<'code'>) => {
    const codeHTML = highlight(children as string);
    return <code dangerouslySetInnerHTML={{ __html: codeHTML }} {...props} />;
  },
  table: ({ children, ...props }: ComponentPropsWithoutRef<'table'>) => (
    <table {...props}>{dropWhitespaceText(children)}</table>
  ),
  thead: ({ children, ...props }: ComponentPropsWithoutRef<'thead'>) => (
    <thead {...props}>{dropWhitespaceText(children)}</thead>
  ),
  tbody: ({ children, ...props }: ComponentPropsWithoutRef<'tbody'>) => (
    <tbody {...props}>{dropWhitespaceText(children)}</tbody>
  ),
  tr: ({ children, ...props }: ComponentPropsWithoutRef<'tr'>) => (
    <tr {...props}>{dropWhitespaceText(children)}</tr>
  ),
  Table: ({ data }: { data: { headers: string[]; rows: string[][] } }) => (
    <table>
      <thead>
        <tr>
          {data.headers.map((header, index) => (
            <th key={index}>{header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.rows.map((row, index) => (
          <tr key={index}>
            {row.map((cell, cellIndex) => (
              <td key={cellIndex}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
  blockquote: (props: BlockquoteProps) => (
    <blockquote
      className="ml-[0.075em] border-l-2 border-hairline pl-4 text-muted"
      {...props}
    />
  ),
  Carousel,
};

declare global {
  type MDXProvidedComponents = typeof components;
}

export function useMDXComponents(): MDXProvidedComponents {
  return components;
}
