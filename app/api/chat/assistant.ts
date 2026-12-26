import { readFileSync } from 'node:fs';
import path from 'node:path';
import { convertToModelMessages, streamText, type UIMessage } from 'ai';
import { listPublishedPosts } from '../../posts';

// Sonnet was the only model with no wrong answers in our evals. Haiku is about 20 times cheaper
// and came close, so compare them again (pnpm eval) before changing this.
export const DEFAULT_MODEL = 'anthropic/claude-sonnet-5.6';

// We pay for every token the model writes, and anyone can use the chat. The prompt asks for two
// to four sentences, so 800 tokens leaves plenty of room. Keep evals/promptfooconfig.yaml the
// same, or the evals will allow longer answers than visitors get.
const MAX_OUTPUT_TOKENS = 800;

// The prompt and profile are Markdown files, not strings in code, so they are easy to edit and
// review. Vercel can miss files that are read this way, so a new one must match the pattern in
// next.config.ts, or it will be missing on the live site.
const readChatFile = (name: string) =>
  readFileSync(path.join(process.cwd(), 'app/api/chat', name), 'utf8');

/**
 * Build the model's instructions: the rules, the facts about Zubin, and the list of posts.
 * The bot has no search yet, so this text is everything it knows about Zubin and the site.
 * context: extra text to answer from. The site passes nothing. The evals pass a whole post, to
 * test how well a model answers once it has the right text.
 * Returns the text of system-prompt.md with its {{placeholders}} filled in.
 * Throws if system-prompt.md or profile.md is missing.
 */
export function buildSystemPrompt(context = 'None.'): string {
  // Built from app/posts.ts, so a new post reaches the bot without a prompt change.
  const postList = listPublishedPosts()
    .map(
      ({ title, slug, date, tags }) =>
        `- [${title}](/writing/${slug}) (${date}, ${tags.join(', ')})`,
    )
    .join('\n');

  // replace() gives "$" a special meaning in a plain string, and posts with code contain "$".
  // Text returned from a function is inserted exactly as it is.
  return readChatFile('system-prompt.md')
    .replace('{{profile}}', () => readChatFile('profile.md'))
    .replace('{{posts}}', () => postList)
    .replace('{{context}}', () => context);
}

/**
 * Ask the model to answer the last message in a chat. Every call costs money.
 * messages: the whole chat, oldest first. The model remembers nothing between calls, so a
 * follow-up like "and when was that?" only makes sense with the earlier messages.
 * abortSignal: cancels the answer. Pass the request's signal, so we stop paying when a visitor
 * closes the page.
 * Returns the AI SDK's stream result, so the visitor can read the answer while it is written.
 */
export async function streamAssistantReply(messages: UIMessage[], abortSignal?: AbortSignal) {
  return streamText({
    model: DEFAULT_MODEL,
    instructions: buildSystemPrompt(),
    messages: await convertToModelMessages(messages),
    maxOutputTokens: MAX_OUTPUT_TOKENS,
    abortSignal,
  });
}
