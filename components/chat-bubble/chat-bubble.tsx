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
    // Most visitors never open the chat, so they should not have to download it.
    // React.lazy would do this too, but it crashes the page if the download fails. This way the
    // visitor can click again.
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
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 rounded-full bg-fg px-5 py-3.5 text-base sm:bottom-10 sm:right-10 font-medium text-bg shadow-lg hover:opacity-85 transition-opacity cursor-pointer"
      >
        {/* Sparkles: the usual sign for an AI assistant. */}
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-6">
          <path d="M10 4l1.9 5.1L17 11l-5.1 1.9L10 18l-1.9-5.1L3 11l5.1-1.9z" />
          <path d="M18.5 2l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z" />
          <path d="M18 15l.8 2.2 2.2.8-2.2.8L18 21l-.8-2.2L15 18l2.2-.8z" />
        </svg>
        {props.buttonLabel}
      </button>

      {/* The chat lives only in this component. Removing it on close would erase the chat. */}
      {ChatWindow && <ChatWindow {...props} isOpen={isOpen} onClose={closeChat} />}
    </>
  );
}
