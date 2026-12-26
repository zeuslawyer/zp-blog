import type { NextConfig } from 'next';
import createMDX from '@next/mdx';

const nextConfig: NextConfig = {
  pageExtensions: ['mdx', 'ts', 'tsx'],

  // The chat endpoint reads its prompt files from disk, so they must ship with the function.
  outputFileTracingIncludes: {
    '/api/chat': ['./app/api/chat/*.md'],
  },

  // The Rust MDX compiler cannot run remark or rehype plugins.
  // If a post ever needs one, remove `experimental.mdxRs`.
  experimental: {
    mdxRs: { mdxType: 'gfm' },
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
