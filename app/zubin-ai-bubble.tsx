'use client';

import Link from 'next/link';
import { ChatBubble, type ChatLinkProps } from '../components/chat-bubble/chat-bubble';
import { ExternalLink } from './content-list';

const exampleQuestions = [
  'How did you go from law to Google?',
  'What do you do now?',
  'Which posts should I read about AI engineering?',
];

// Next's Link changes page without a reload, so the chat stays open.
function ChatLink({ href, ...props }: ChatLinkProps) {
  return href.startsWith('/') ? (
    <Link href={href} {...props} />
  ) : (
    <ExternalLink href={href} {...props} />
  );
}

/** The chat bubble with this blog's name, texts and endpoint. Mounted once, in layout.tsx. */
export function ZubinAiBubble() {
  return (
    <ChatBubble
      api="/api/chat"
      buttonLabel="Ask Zubin AI"
      title="Zubin AI"
      welcomeMessage="Hi I am Zubin AI. I can answer questions about Zubin and the things he writes about."
      exampleQuestions={exampleQuestions}
      maxQuestionLength={500} // Same as MAX_QUESTION_LENGTH in app/api/chat/route.ts.
      LinkComponent={ChatLink}
    />
  );
}
