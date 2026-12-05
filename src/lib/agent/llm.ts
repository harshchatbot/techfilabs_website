import Anthropic from "@anthropic-ai/sdk";
import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import OpenAI from "openai";
import { z } from "zod";
import type { ToolDef } from "./tools";

export type Msg = { role: "user" | "assistant"; content: string };
export type Provider = "anthropic" | "openai";

const REFUSAL = "I can't help with that one. A person from our team can: use the contact form or WhatsApp us.";

/** AGENT_PROVIDER wins; otherwise whichever key is set (Claude first if both). */
export function pickProvider(): Provider | null {
  const forced = process.env.AGENT_PROVIDER?.toLowerCase();
  if (forced === "openai" && process.env.OPENAI_API_KEY) return "openai";
  if (forced === "anthropic" && process.env.ANTHROPIC_API_KEY) return "anthropic";
  if (process.env.ANTHROPIC_API_KEY) return "anthropic";
  if (process.env.OPENAI_API_KEY) return "openai";
  return null;
}

/** True when the provider says it is rate limited, so the route can answer 429. */
export function isRateLimit(err: unknown) {
  return err instanceof Anthropic.RateLimitError || err instanceof OpenAI.RateLimitError;
}

export async function runAgent(provider: Provider, system: string, tools: ToolDef[], messages: Msg[]): Promise<string> {
  return provider === "openai" ? runOpenAI(system, tools, messages) : runClaude(system, tools, messages);
}

async function runClaude(system: string, tools: ToolDef[], messages: Msg[]) {
  const client = new Anthropic(); // reads ANTHROPIC_API_KEY
  const final = await client.beta.messages.toolRunner({
    model: process.env.AGENT_MODEL ?? "claude-opus-5-5",
    max_tokens: 1500,
    max_iterations: 6,
    system: [{ type: "text", text: system, cache_control: { type: "ephemeral" } }],
    output_config: { effort: "low" },
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    tools: tools.map((t) => betaZodTool(t)),
    messages,
  });
  if (final.stop_reason === "refusal") return REFUSAL;
  return final.content
    .filter((b): b is Anthropic.Beta.Messages.BetaTextBlock => b.type === "text")
    .map((b) => b.text)
    .join("\n")
    .trim();
}

async function runOpenAI(system: string, tools: ToolDef[], messages: Msg[]) {
  const client = new OpenAI(); // reads OPENAI_API_KEY
  const byName = new Map(tools.map((t) => [t.name, t]));
  const oaTools: OpenAI.Chat.Completions.ChatCompletionTool[] = tools.map((t) => ({
    type: "function",
    function: { name: t.name, description: t.description, parameters: z.toJSONSchema(t.inputSchema) as Record<string, unknown> },
  }));
  const convo: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [{ role: "system", content: system }, ...messages];

  for (let i = 0; i < 6; i++) {
    const res = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-5.4-mini",
      max_completion_tokens: 1500,
      tools: oaTools,
      messages: convo,
    });
    const msg = res.choices[0]?.message;
    if (!msg) return "";
    if (msg.refusal) return REFUSAL;
    const calls = (msg.tool_calls ?? []).filter((c) => c.type === "function");
    if (!calls.length) return (msg.content ?? "").trim();

    convo.push(msg);
    for (const call of calls) {
      let out: string;
      try {
        const t = byName.get(call.function.name);
        if (!t) throw new Error(`Unknown tool ${call.function.name}`);
        const input = t.inputSchema.safeParse(JSON.parse(call.function.arguments || "{}"));
        if (!input.success) throw new Error(`Invalid input: ${input.error.issues.map((x) => x.message).join("; ")}`);
        out = await t.run(input.data);
      } catch (e) {
        out = `Error: ${e instanceof Error ? e.message : String(e)}`;
      }
      convo.push({ role: "tool", tool_call_id: call.id, content: out });
    }
  }
  return "";
}
