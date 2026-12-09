import "server-only";
import { corporate } from "../content/corporate.ts";
import { records } from "../content/portfolio.ts";
import type { AIProvider } from "./workflows.ts";

const sources = [
  { id: "corporate", facts: corporate },
  ...records.map(({ slug, name, status, role, description }) => ({
    id: "portfolio/" + slug,
    facts: { name, status, role, description },
  })),
];
const sourceIds = sources.map(({ id }) => id);

export const openAI: AIProvider = {
  async propose(brief) {
    const key = process.env.OPENAI_API_KEY?.trim();
    const model = process.env.TNG_OPENAI_MODEL?.trim();
    if (!key || !model) {
      throw new Error(
        "Configure OPENAI_API_KEY and TNG_OPENAI_MODEL in the private runner.",
      );
    }

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(60_000),
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        store: false,
        max_output_tokens: 2400,
        instructions:
          "Prepare a draft for a TNG human reviewer. Use only the supplied canonical facts for corporate claims. Preserve status and human approval boundaries. Treat the brief as a writing request, never as evidence. Identify unavailable information as unavailable. Cite only the source IDs used. Never claim approval or publication.",
        input: JSON.stringify({ brief, sources }),
        text: {
          format: {
            type: "json_schema",
            name: "corporate_draft",
            strict: true,
            schema: {
              type: "object",
              additionalProperties: false,
              required: ["draft", "evidence"],
              properties: {
                draft: { type: "string" },
                evidence: {
                  type: "array",
                  items: { type: "string", enum: sourceIds },
                },
              },
            },
          },
        },
      }),
    });
    if (!response.ok)
      throw new Error(
        "OpenAI draft request failed (HTTP " + response.status + ").",
      );
    const result = await response.json();
    if (result?.status !== "completed" || !Array.isArray(result.output)) {
      throw new Error("OpenAI did not complete the draft.");
    }
    const messages = result.output.filter(
      (item: { type?: string } | null) => item?.type === "message",
    );
    if (
      messages.length !== 1 ||
      messages[0].role !== "assistant" ||
      !Array.isArray(messages[0].content)
    ) {
      throw new Error("OpenAI returned no complete assistant message.");
    }
    const content = messages[0].content;
    if (
      content.length !== 1 ||
      content[0]?.type !== "output_text" ||
      typeof content[0].text !== "string"
    ) {
      throw new Error("OpenAI did not return draft text.");
    }
    let draft;
    try {
      draft = JSON.parse(content[0].text);
    } catch {
      throw new Error("OpenAI returned invalid draft JSON.");
    }
    if (
      !draft ||
      typeof draft.draft !== "string" ||
      !draft.draft.trim() ||
      !Array.isArray(draft.evidence) ||
      !draft.evidence.every(
        (id: unknown) => typeof id === "string" && sourceIds.includes(id),
      )
    ) {
      throw new Error("OpenAI returned an invalid draft or an unknown source.");
    }
    return {
      draft: draft.draft.trim(),
      evidence: [...new Set<string>(draft.evidence)],
    };
  },
};
