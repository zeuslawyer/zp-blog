'use client';

/*
 * A chat bubble for any React site. Keep this folder free of imports from the site or from
 * Next.js, so it can move to its own package.
 *
 * The site must provide:
 * - An endpoint that speaks the AI SDK's UI message stream (see `api`). It should answer 429 when
 *   the visitor asks too often and 413 when the chat is too long.
 * - Tailwind CSS 4, with these colours in its theme: bg, fg, muted, surface, hairline, link.
 */

import {
  type ComponentType,
  type MouseEventHandler,
  type ReactNode,
  useRef,
  useState,
} from 'react';

export type ChatLinkProps = {
  href: string;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  children?: ReactNode;
};

export type ChatBubbleProps = {
  /** URL of the chat endpoint, e.g. "/api/chat". */
  api: string;
  /** Text on the button that opens the chat, e.g. "Ask our AI". Say that it is an AI. */
  buttonLabel: string;
  /** Name shown at the top of the chat window. */
  title: string;
  /** First message the visitor sees. Fixed text: it is not sent to the model. */
  welcomeMessage: string;
  /** Starter questions to click. They go away after the first message. */
  exampleQuestions: string[];
  /** Most characters allowed in one question. Match the endpoint's own limit. */
  maxQuestionLength: number;
  /** Renders links inside answers. Pass one that uses the site's router, so that following a
   * link does not reload the page and lose the chat. */
  LinkComponent: ComponentType<ChatLinkProps>;
};

type ChatWindowComponent = typeof import('./chat-window').ChatWindow;

/**
 * A labelled button in the bottom-right corner that opens a chat window.
 * Mount it once in the site's layout. The chat lasts until the page reloads.
 */
export function ChatBubble(props: ChatBubbleProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [ChatWindow, setChatWindow] = useState<ChatWindowComponent | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  async function openChat() {
    // Load the chat code on the first click, so that pages stay light for everyone else.
    // Not React.lazy: if the download fails, lazy would crash the page. Here the button stays.
    if (!ChatWindow) {
      try {
        const chatWindowModule = await import('./chat-window');
        setChatWindow(() => chatWindowModule.ChatWindow);
      } catch {
        return;
      }
    }
    setIsOpen(true);
  }

  function closeChat() {
    setIsOpen(false);
    buttonRef.current?.focus();
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={openChat}
        aria-expanded={isOpen}
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full bg-fg px-4 py-3 text-sm font-medium text-bg shadow-lg hover:opacity-85 transition-opacity cursor-pointer"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8A8.5 8.5 0 0 1 12.5 3a8.38 8.38 0 0 1 8.5 8.5z" />
        </svg>
        {props.buttonLabel}
      </button>

      {/* Stays mounted when closed, so that closing does not lose the chat. */}
      {ChatWindow && <ChatWindow {...props} isOpen={isOpen} onClose={closeChat} />}
    </>
  );
}
