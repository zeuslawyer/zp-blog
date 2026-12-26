'use client';

import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport, type UIMessage } from 'ai';
import { type FormEvent, type KeyboardEvent, useEffect, useRef, useState } from 'react';
import Markdown from 'react-markdown';
import type { ChatBubbleProps } from './chat-bubble';

type ChatWindowProps = ChatBubbleProps & { isOpen: boolean; onClose: () => void };

const headerButtonClass = 'text-sm text-muted hover:text-fg transition-colors cursor-pointer';

const readText = (message: UIMessage) =>
  message.parts.map((part) => (part.type === 'text' ? part.text : '')).join('');

/**
 * fetch() for useChat, with errors that a visitor can understand.
 * useChat shows whatever message we throw. Without this, that is the server's raw reply.
 */
async function fetchWithReadableErrors(...args: Parameters<typeof fetch>): Promise<Response> {
  const response = await fetch(...args);
  if (response.status === 429) throw new Error('Too many questions. Please wait a minute.');
  if (response.status === 413) throw new Error('This chat is full. Please start a new chat.');
  if (!response.ok) throw new Error('Something went wrong. Please try again.');
  return response;
}

/**
 * The open chat: title bar, messages, and the text box.
 * isOpen: false hides the window but keeps the chat.
 * onClose: called when the visitor closes it with the button, Escape, or (on a phone) a link.
 */
export function ChatWindow({
  api,
  title,
  welcomeMessage,
  exampleQuestions,
  maxQuestionLength,
  LinkComponent,
  isOpen,
  onClose,
}: ChatWindowProps) {
  const [transport] = useState(
    () => new DefaultChatTransport({ api, fetch: fetchWithReadableErrors }),
  );
  const { messages, sendMessage, setMessages, status, error, clearError, regenerate, stop } =
    useChat({ transport });
  const [question, setQuestion] = useState('');
  const textBoxRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isOpen) textBoxRef.current?.focus();
  }, [isOpen]);

  const isBusy = status === 'submitted' || status === 'streaming';
  const lastMessage = messages[messages.length - 1];
  const isWaitingForText = isBusy && !(lastMessage?.role === 'assistant' && readText(lastMessage));

  function sendQuestion(text: string) {
    if (isBusy || !text.trim()) return;
    sendMessage({ text: text.trim() });
    setQuestion('');
    textBoxRef.current?.focus();
  }

  function startNewChat() {
    stop();
    clearError();
    setMessages([]);
    textBoxRef.current?.focus();
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    sendQuestion(question);
  }

  function handleTextBoxKey(event: KeyboardEvent) {
    // People typing Japanese or Chinese press Enter to pick a word. isComposing is true then, and
    // sending would cut off their question.
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      sendQuestion(question);
    }
  }

  // On a phone the window covers the page, so close it to show the page the link opened.
  function closeOnPhone() {
    if (window.matchMedia('(max-width: 639px)').matches) onClose();
  }

  return (
    <section
      hidden={!isOpen}
      aria-label={title}
      onKeyDown={(event) => event.key === 'Escape' && onClose()}
      className="fixed inset-x-2 bottom-2 z-50 flex h-[min(36rem,85dvh)] flex-col rounded-2xl border border-hairline bg-bg text-fg shadow-xl sm:left-auto sm:right-10 sm:bottom-10 sm:w-96 [&[hidden]]:hidden"
    >
      <header className="flex items-center gap-4 border-b border-hairline px-4 py-3">
        <h2 className="flex-1 font-semibold tracking-tight">{title}</h2>
        {messages.length > 0 && (
          <button type="button" onClick={startNewChat} className={headerButtonClass}>
            New chat
          </button>
        )}
        <button type="button" onClick={onClose} className={headerButtonClass}>
          Close
        </button>
      </header>

      {/* column-reverse makes the browser follow new text as it arrives, but stay put if the
          visitor scrolls up to read. Doing that in JavaScript takes much more code. */}
      <div className="flex flex-1 flex-col-reverse overflow-y-auto overscroll-contain">
        <div role="log" className="mb-auto space-y-4 p-4 text-[15px] leading-relaxed">
          <p>{welcomeMessage}</p>

          {messages.length === 0 && (
            <div className="flex flex-col items-start gap-2">
              {exampleQuestions.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => sendQuestion(example)}
                  className="rounded-xl border border-hairline px-3 py-1.5 text-left text-sm text-link hover:bg-surface transition-colors cursor-pointer"
                >
                  {example}
                </button>
              ))}
            </div>
          )}

          {messages.map((message) =>
            message.role === 'user' ? (
              <p
                key={message.id}
                className="ml-auto w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-2xl bg-surface px-3 py-2"
              >
                {readText(message)}
              </p>
            ) : (
              <div key={message.id} className="space-y-3 break-words">
                <Markdown
                  disallowedElements={['img']}
                  components={{
                    a: ({ href = '', children }) => (
                      <LinkComponent
                        href={href}
                        onClick={closeOnPhone}
                        className="text-link hover:underline underline-offset-4"
                      >
                        {children}
                      </LinkComponent>
                    ),
                    ul: ({ children }) => <ul className="list-disc space-y-1 pl-5">{children}</ul>,
                    ol: ({ children }) => (
                      <ol className="list-decimal space-y-1 pl-5">{children}</ol>
                    ),
                  }}
                >
                  {readText(message)}
                </Markdown>
              </div>
            ),
          )}

          {isWaitingForText && <p className="text-muted">Thinking…</p>}

          {error && (
            <p role="alert" className="text-muted">
              {error.message}{' '}
              <button
                type="button"
                onClick={() => regenerate()}
                className="text-link hover:underline underline-offset-4 cursor-pointer"
              >
                Try again
              </button>
            </p>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex items-end gap-2 border-t border-hairline p-3">
        <textarea
          ref={textBoxRef}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          onKeyDown={handleTextBoxKey}
          maxLength={maxQuestionLength}
          rows={2}
          aria-label="Your question"
          placeholder="Ask a question"
          className="flex-1 resize-none rounded-xl bg-surface px-3 py-2 text-base placeholder:text-muted"
        />
        <button
          type="submit"
          disabled={isBusy || !question.trim()}
          className="rounded-xl bg-fg px-3 py-2 text-sm font-medium text-bg disabled:opacity-40 cursor-pointer disabled:cursor-default"
        >
          Send
        </button>
      </form>
    </section>
  );
}
