import { buildSystemPrompt } from '../app/api/chat/assistant';

/**
 * Promptfoo prompt: the same instructions the site uses, then one question.
 * vars.question: what the visitor asks.
 * vars.context: optional post text for the model to answer from.
 */
export default function buildEvalPrompt({
  vars,
}: {
  vars: { question: string; context?: string };
}) {
  return [
    { role: 'system', content: buildSystemPrompt(vars.context) },
    { role: 'user', content: vars.question },
  ];
}
