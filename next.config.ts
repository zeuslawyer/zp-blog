import type { NextConfig } from 'next';
import createMDX from '@next/mdx';

const nextConfig: NextConfig = {
  pageExtensions: ['mdx', 'ts', 'tsx'],

  // The Rust MDX compiler cannot run remark or rehype plugins.
  // If a post ever needs one, remove `experimental.mdxRs`.
  experimental: {
    mdxRs: { mdxType: 'gfm' },
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
