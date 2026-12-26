import {
  createUIMessageStreamResponse,
  toUIMessageStream,
  type UIMessage,
  validateUIMessages,
} from 'ai';
import { streamAssistantReply } from './assistant';

export const maxDuration = 30;

// Characters. Long enough for a real question, too short to paste in a document for the bot to
// work on at our cost. Change it in app/zubin-ai-bubble.tsx too, or the text box will accept
// questions that this endpoint rejects.
const MAX_QUESTION_LENGTH = 500;
// Characters, about 15,000 tokens. Each question re-sends the whole chat, so a long chat costs
// more with every question: 3 to 4 cents each at this size.
const MAX_CHAT_LENGTH = 60_000;

const readText = (message: UIMessage) =>
  message.parts.map((part) => (part.type === 'text' ? part.text : '')).join('');

/**
 * Reject any chat that our own chat window could not have sent. This endpoint is public, so
 * people can call it with a script and try to change the bot's rules or run up the bill.
 * body: the parsed JSON request body.
 * Returns the chat's messages, ready for the model.
 * Throws if the chat breaks a rule below.
 */
async function parseChatMessages(body: unknown): Promise<UIMessage[]> {
  const { messages: rawMessages } = body as { messages: unknown };
  const messages = await validateUIMessages({ messages: rawMessages });

  for (const { role, parts } of messages) {
    // The model obeys system messages, so a visitor could use one to replace our rules.
    if (role === 'system') throw new Error('System messages are not allowed');
    // The chat window cannot send files, and images cost far more to process than text.
    if (role === 'user' && parts.some((part) => part.type !== 'text')) {
      throw new Error('Questions must be text');
    }
  }

  const question = messages[messages.length - 1];
  const questionText = readText(question).trim();
  if (question.role !== 'user' || !questionText || questionText.length > MAX_QUESTION_LENGTH) {
    throw new Error('The last message must be a question of an allowed length');
  }

  // The browser sends back earlier answers with extra parts that the AI SDK added, such as the
  // model's reasoning. Sending those again would cost money and add nothing.
  return messages.map((message) => ({
    ...message,
    parts: message.parts.filter((part) => part.type === 'text'),
  }));
}

/**
 * Answer a visitor's question. Request body: `{ messages }`, the whole chat from `useChat`.
 * Streams the answer. Returns 400 for a chat that breaks the rules, and 413 for one that is too
 * long: a separate code, so the chat window can tell the visitor to start a new chat.
 * There is no rate limit here on purpose. A Vercel Firewall rule does it before this code runs.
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
