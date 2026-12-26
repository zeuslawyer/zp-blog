import {
  createUIMessageStreamResponse,
  toUIMessageStream,
  type UIMessage,
  validateUIMessages,
} from 'ai';
import { streamAssistantReply } from './assistant';

export const maxDuration = 30;

// In characters. The bubble's text box uses the same question limit (app/zubin-ai-bubble.tsx).
const MAX_QUESTION_LENGTH = 500;
// About 15,000 tokens. Every question re-sends the whole chat, so this caps its cost.
const MAX_CHAT_LENGTH = 60_000;

const readText = (message: UIMessage) =>
  message.parts.map((part) => (part.type === 'text' ? part.text : '')).join('');

/**
 * Check the chat a browser sent, because anyone can call this public endpoint.
 * body: the parsed JSON request body.
 * Returns the messages to send to the model, with text parts only.
 * Throws if the chat is malformed, has a system message, has a file or other non-text
 * part from the visitor, or does not end with a visitor's question of an allowed length.
 */
async function parseChatMessages(body: unknown): Promise<UIMessage[]> {
  const { messages: rawMessages } = body as { messages: unknown };
  const messages = await validateUIMessages({ messages: rawMessages });

  for (const { role, parts } of messages) {
    if (role === 'system') throw new Error('System messages are not allowed');
    if (role === 'user' && parts.some((part) => part.type !== 'text')) {
      throw new Error('Questions must be text');
    }
  }

  const question = messages[messages.length - 1];
  const questionText = readText(question).trim();
  if (question.role !== 'user' || !questionText || questionText.length > MAX_QUESTION_LENGTH) {
    throw new Error('The last message must be a question of an allowed length');
  }

  // The AI SDK adds step markers and reasoning to answers. The model needs only their text.
  return messages.map((message) => ({
    ...message,
    parts: message.parts.filter((part) => part.type === 'text'),
  }));
}

/**
 * Answer a visitor's question. Request body: `{ messages }`, the whole chat from `useChat`.
 * Streams the answer. Returns 400 for a bad request and 413 for a chat that is too long.
 * The rate limit is a Vercel Firewall rule, not code.
 */
export async function POST(request: Request) {
  let messages: UIMessage[];
  try {
    messages = await parseChatMessages(await request.json());
  } catch {
    return new Response('Bad request', { status: 400 });
  }

  const chatLength = messages.reduce((total, message) => total + readText(message).length, 0);
  if (chatLength > MAX_CHAT_LENGTH) {
    return new Response('This chat is too long', { status: 413 });
  }

  const result = await streamAssistantReply(messages, request.signal);
  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream, sendReasoning: false }),
  });
}
