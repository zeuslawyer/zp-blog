import { readFileSync } from 'node:fs';
import path from 'node:path';
import { convertToModelMessages, streamText, type UIMessage } from 'ai';
import { listPublishedPosts } from '../../posts';

// An AI Gateway model id. To change the model, change this string.
export const DEFAULT_MODEL = 'anthropic/claude-sonnet-5.6';
// Caps the cost of one answer. evals/promptfooconfig.yaml uses the same number.
const MAX_OUTPUT_TOKENS = 800;

// next.config.ts lists these files so that Vercel ships them with the function.
const readChatFile = (name: string) =>
  readFileSync(path.join(process.cwd(), 'app/api/chat', name), 'utf8');

/**
 * Build the instructions the model gets before the conversation.
 * context: optional reference text, such as the full text of a post. The evals pass a post here.
 * Returns system-prompt.md with its {{profile}}, {{posts}} and {{context}} slots filled.
 * Throws if system-prompt.md or profile.md cannot be read.
 */
export function buildSystemPrompt(context = 'None.'): string {
  const posts = listPublishedPosts()
    .map(
      (post) => `- [${post.title}](/writing/${post.slug}) (${post.date}, ${post.tags.join(', ')})`,
    )
    .join('\n');
  const slots: Record<string, string> = { profile: readChatFile('profile.md'), posts, context };

  // One pass, so a post that contains "{{posts}}" is left as it is.
  return readChatFile('system-prompt.md').replace(
    /\{\{(profile|posts|context)\}\}/g,
    (_, slot: string) => slots[slot],
  );
}

/**
 * Ask the model to answer the last message in a chat.
 * messages: the whole chat so far, oldest first.
 * abortSignal: stops the model, and its cost, when the visitor leaves.
 * Returns the AI SDK's stream result. Costs money on every call.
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
