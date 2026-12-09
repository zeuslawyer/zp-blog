/**
 * Talks, videos and written resources listed on /content.
 * Each section has items, subsections (a heading plus items), or both.
 * An item with a youtubeId renders as a video thumbnail card; others as plain links.
 * featured: youtubeIds of the videos shown first, in display order; the rest go under "More".
 */
export type ContentItem = {
  title: string;
  url: string;
  youtubeId?: string;
  eventUrl?: string;
  note?: string;
};

type ContentSubsection = {
  title: string;
  items: ContentItem[];
};

export type ContentSection = {
  title: string;
  playlist?: { title: string; url: string };
  featured?: string[];
  items?: ContentItem[];
  subsections?: ContentSubsection[];
};

function buildVideoItem(title: string, youtubeId: string): ContentItem {
  return {
    title,
    url: `https://www.youtube.com/watch?v=${youtubeId}`,
    youtubeId
  };
}

/**
 * Turn a heading's text into its anchor id, e.g. "Step 1: Setup" -> "step-1-setup".
 * Used by /content section headings and by post headings (mdx-components.tsx), so a
 * link like /content#web3 or #step-1 inside a post keeps working.
 */
export function buildAnchorId(text: string): string {
  return text
    .toLowerCase()
    .replace(/ /g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Every item in a section: its own items, then each subsection's. */
export function listAllItems(section: ContentSection): ContentItem[] {
  return [
    ...(section.items ?? []),
    ...(section.subsections?.flatMap((sub) => sub.items) ?? [])
  ];
}

/**
 * Get a section's featured videos in display order.
 * section: one entry of contentSections. Returns [] if it has no featured list.
 * Throws if a featured youtubeId is not in the section (a typo in the data).
 */
export function pickFeaturedItems(section: ContentSection): ContentItem[] {
  const all = listAllItems(section);
  return (section.featured ?? []).map((id) => {
    const item = all.find((i) => i.youtubeId === id);
    if (!item) throw new Error(`Featured video ${id} not in "${section.title}"`);
    return item;
  });
}

/** Drop the section's featured videos from items. Used to build the "More" list. */
export function removeFeaturedItems(
  items: ContentItem[],
  section: ContentSection
): ContentItem[] {
  return items.filter((i) => !(i.youtubeId && section.featured?.includes(i.youtubeId)));
}

/**
 * Pick a few items from a section to preview on the landing page.
 * section: one entry of contentSections.
 * Returns the first 2 featured videos (two thumbnails fill one row) if the section has
 * any, otherwise its first 3 items (subsections included).
 */
export function pickSectionHighlights(section: ContentSection): ContentItem[] {
  if (section.featured) return pickFeaturedItems(section).slice(0, 2);
  return listAllItems(section).slice(0, 3);
}

export const contentSections: ContentSection[] = [
  {
    title: 'Conferences / Public speaking',
    featured: ['yF7drdhgMMA', 'T5u6-22cQAU', '4LwbR7hqrq8', '7HpYVkCJPjI'],
    items: [
      {
        title: "Chainlink's Annual SmartCon Conference - NY - Q4 2025",
        url: 'https://youtu.be/yF7drdhgMMA?si=Yixm8JYci8HOuY1S&t=2019',
        youtubeId: 'yF7drdhgMMA'
      },
      {
        title: 'The Developer Experience Factor',
        url: 'https://www.youtube.com/watch?v=T5u6-22cQAU',
        youtubeId: 'T5u6-22cQAU'
      },
      {
        title:
          'Road To AI Engineer Melbourne (Sept 2026): Where Every AI Voice Agent Breaks (And Why)',
        url: 'https://youtu.be/7HpYVkCJPjI',
        youtubeId: '7HpYVkCJPjI',
        eventUrl: 'https://luma.com/mlai-m1d6?tk=wXJEcE',
        note: 'audience recording'
      },
      {
        title: 'Power of Chainlink Oracle Nodes',
        url: 'https://youtu.be/4LwbR7hqrq8',
        youtubeId: '4LwbR7hqrq8'
      },
      {
        title:
          'Q&A With Kemal El Moujaid (CPO, Ex PM Director of TensorFlow)',
        url: 'https://www.youtube.com/watch?v=LWSSt5tRsBM',
        youtubeId: 'LWSSt5tRsBM'
      },
      {
        title: 'Q&A With Sergey Nazarov (Founder & CEO, Chainlink)',
        url: 'https://www.youtube.com/watch?v=EBWfXfpuIYg',
        youtubeId: 'EBWfXfpuIYg'
      }
    ]
  },
  {
    title: 'Voice AI Agents (Cartesia)',
    featured: ['nlq6nH3kgZU', '0GW7xX5nT4Y', 'mQeTvjn6MAc', 'zFchFdePjAU'],
    playlist: {
      title: 'Building With Cartesia',
      url: 'https://www.youtube.com/playlist?list=PLKpbmo98clzE'
    },
    subsections: [
      {
        title: 'Voice agent use cases and decision-making',
        items: [
          {
            title:
              'Claude Vs Jev Head to Head - Decision Making in Voice Agents',
            url: 'https://youtu.be/nlq6nH3kgZU',
            youtubeId: 'nlq6nH3kgZU'
          },
          buildVideoItem(
            'Replace IVR Menus with AI: Call Routing with Jev + Cartesia',
            '0GW7xX5nT4Y'
          ),
          buildVideoItem(
            'Early Intent Detection for Voice Agents - Jev + Cartesia',
            'mQeTvjn6MAc'
          ),
          buildVideoItem(
            'How to Build an AI Sales Coach With Cartesia Managed Agents',
            'vY_yJAr_d1Q'
          ),
          buildVideoItem(
            'Replace Survey Forms with Voice AI: TTS + STT Survey Pipeline',
            '5Dh2JWNW0mo'
          ),
          buildVideoItem(
            'Build a Talking AI Agent Avatar in Minutes: Cartesia + HeyGen LiveAvatar',
            'sX47LzwmM-0'
          )
        ]
      },
      {
        title: 'Build a voice digital twin (3-part series)',
        items: [
          buildVideoItem(
            'How To Build a Voice AI Digital Twin Agent in 5 Minutes (No Code)',
            '2ujkoutedNI'
          ),
          buildVideoItem(
            'AI Voice Digital Twin Agent that Answers Recruiters - Part 2 (Tool Calling)',
            'eKVfJeZJ13Q'
          ),
          buildVideoItem(
            'Build Your Digital Twin That Sends Email Automatically (using AgentMail) - Part 3',
            'UY9-Ov8xqvE'
          )
        ]
      },
      {
        title: 'Speech-to-text (STT)',
        items: [
          buildVideoItem(
            'How to Send Real-Time Audio to a Speech-to-Text API — Auto vs Manual vs Batch',
            'tIyeP5LmkcM'
          ),
          buildVideoItem(
            'Domain-Specific Speech-to-Text for Voice Agents: Ink-2 Code Walkthrough',
            'zIqKU2o6jAg'
          ),
          buildVideoItem(
            'How to Fix Speech-to-Text Errors on Names & Brands — Cartesia Keyterm Prompting',
            'FBytr4NMuXw'
          )
        ]
      },
      {
        title: 'Text-to-speech (TTS) and voices',
        items: [
          buildVideoItem(
            'Cartesia TTS Prompting Guide: How to Create Natural-Sounding Voice Agents',
            '8bEexPszYKY'
          ),
          buildVideoItem(
            'How to Choose the Right Voice for Your Voice Agent (not just benchmarks)',
            'Qm1Ua59hNs0'
          ),
          buildVideoItem(
            'Multilingual TTS for Enterprise Training: Sonic-3.5 Code Walkthrough',
            'uNHKiQDM0oA'
          ),
          buildVideoItem(
            'Can TTS Handle Hinglish Code-Switching? We Tested It Live on Reddit',
            'NMsgDO50-Qo'
          ),
          buildVideoItem(
            "Voice AI That Switches to Hindi Mid-Conversation (Cartesia June '26 Launch Demo)",
            '_yJ0PaD-IHo'
          )
        ]
      },
      {
        title: 'Latency and performance',
        items: [
          buildVideoItem(
            'TTS Latency Reduction Technique - Audio Caching Coding Tutorial',
            'LHEV7rj_eQU'
          ),
          buildVideoItem(
            'How to Reduce TTS Latency in Cartesia Voice Agents: Audio Caching Coding Pattern',
            'zFchFdePjAU'
          ),
          buildVideoItem(
            'Build Voice AI Agents 3x Faster With These 5 Cartesia Tricks',
            'IYx48iS9Owo'
          )
        ]
      },
      {
        title: 'Voice AI fundamentals',
        items: [
          buildVideoItem(
            'STT, TTS, VAD, TTFB: Voice Agent Terms You Must Know',
            'xw7vzHsvurw'
          )
        ]
      }
    ]
  },
  {
    title: 'Web3',
    featured: ['ZrbDN9Svank', 'Z7UNjk_roXI', 't5eVm4bTnzo', '4lfNmxafST4'],
    items: [
      {
        title: 'What is the ABI in EVM programming',
        url: 'https://www.youtube.com/watch?v=Z7UNjk_roXI&t=19s',
        youtubeId: 'Z7UNjk_roXI'
      },
      {
        title: 'Understanding Solidity Reentrancy Attacks',
        url: 'https://www.youtube.com/watch?v=ZrbDN9Svank',
        youtubeId: 'ZrbDN9Svank'
      },
      {
        title: 'Chainlink Functions (Deprecated) Global Masterclass',
        url: 'https://www.youtube.com/watch?v=t5eVm4bTnzo',
        youtubeId: 't5eVm4bTnzo'
      },
      {
        title: 'Blockchain For Web Developers (Webinar)',
        url: 'https://www.youtube.com/watch?v=4lfNmxafST4&t=20s',
        youtubeId: '4lfNmxafST4'
      }
    ]
  },
  {
    title: 'Third Party Publications',
    subsections: [
      {
        title: 'freeCodeCamp handbooks',
        items: [
          {
            title: 'System Design Handbook',
            url: 'https://www.freecodecamp.org/news/systems-design-for-interviews/'
          },
          {
            title: 'Solidity Handbook',
            url: 'https://www.freecodecamp.org/news/learn-solidity-handbook/'
          }
        ]
      },
      {
        title: 'Cartesia.ai blog',
        items: [
          {
            title: 'TTS voices vs the Model',
            url: 'https://www.cartesia.ai/blog/tts-model-vs-voice'
          },
          {
            title: 'Understanding Precision vs Recall',
            url: 'https://www.cartesia.ai/blog/precision-recall-voice-ai'
          },
          {
            title: 'Guide to Choosing Voice AI Models',
            url: 'https://www.cartesia.ai/blog/choosing-voice-ai-models'
          },
          {
            title: 'Beginners Guide to Voice AI Terminology',
            url: 'https://www.cartesia.ai/blog/voice-terminology'
          }
        ]
      },
      {
        title: 'Chainlink blog',
        items: [
          {
            title: 'What are token standards',
            url: 'https://chain.link/blog/token-standards'
          },
          {
            title: 'Decentralized Payments to Spotify Artists (Demo)',
            url: 'https://web.archive.org/web/20260519064727/https://blog.chain.link/create-a-dapp-to-pay-music-artists-based-on-spotify-streams/',
            note: 'Wayback Machine'
          },
          {
            title:
              'Build Dynamic ERC-721 NFTs Using Three Chainlink Trust-Minimized Services',
            url: 'https://web.archive.org/web/20260418223723/https://blog.chain.link/dynamic-nfts-chainlink-automation-vrf-price-feeds/',
            note: 'Wayback Machine'
          },
          {
            title: 'Proof of Reserves for StableCoins',
            url: 'https://chain.link/blog/stablecoins-and-proof-of-reserve'
          },
          {
            title: 'Reentrancy Attacks and The DAO Hack',
            url: 'https://web.archive.org/web/20260218100456/https://blog.chain.link/reentrancy-attacks-and-the-dao-hack/',
            note: 'Wayback Machine'
          },
          {
            title: 'More Chainlink posts',
            url: 'https://web.archive.org/web/20260519064727/https://blog.chain.link/author/zubin-pratap/',
            note: 'Wayback Machine'
          }
        ]
      }
    ]
  },
  {
    title: 'My YouTube Channel',
    items: [
      {
        title: 'My YouTube channel',
        url: 'https://www.youtube.com/@zubinpratap/videos',
        note: 'mainly career change'
      }
    ]
  }
];
