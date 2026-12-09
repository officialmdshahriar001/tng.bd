import assert from "node:assert/strict";
import { test } from "node:test";
import { openAI } from "./openai.ts";
import { prepareDraft } from "./workflows.ts";

test("OpenAI draft integration", async (t) => {
  t.mock.method(globalThis, "fetch", () => {
    throw new Error("Unexpected network request");
  });
  const env = { ...process.env };
  t.after(() => {
    for (const name of [
      "OPENAI_API_KEY",
      "TNG_OPENAI_MODEL",
      "TNG_AI_PROVIDER",
    ]) {
      if (env[name] === undefined) delete process.env[name];
      else process.env[name] = env[name];
    }
  });
  process.env.TNG_AI_PROVIDER = "openai";
  process.env.TNG_OPENAI_MODEL = "test-model";
  const registry = new Map([["openai", openAI]]);
  const run = () => prepareDraft(registry, "Describe the operating brand.");
  delete process.env.OPENAI_API_KEY;
  await assert.rejects(run, /Configure/);
  assert.equal(fetch.mock.callCount(), 0);
  process.env.OPENAI_API_KEY = "offline-test";
  const reply = (value) =>
    Response.json({
      status: "completed",
      output: [
        {
          type: "message",
          role: "assistant",
          content: [{ type: "output_text", text: JSON.stringify(value) }],
        },
      ],
    });
  fetch.mock.mockImplementationOnce((url, init) => {
    assert.equal(url, "https://api.openai.com/v1/responses");
    const payload = JSON.parse(init.body);
    assert.equal(payload.store, false);
    assert.equal(payload.model, "test-model");
    assert.equal(payload.tools, undefined);
    const sources = JSON.parse(payload.input).sources;
    assert.equal(
      sources.find((s) => s.id === "portfolio/tech-and-gear").facts.status,
      "OPERATING",
    );
    return reply({
      draft: "TECH & GEAR is operating.",
      evidence: ["portfolio/tech-and-gear"],
    });
  });
  assert.deepEqual(await run(), {
    stage: "draft",
    draft: "TECH & GEAR is operating.",
    evidence: ["portfolio/tech-and-gear"],
  });
  fetch.mock.mockImplementationOnce(() =>
    reply({ draft: "Unsupported", evidence: ["made-up"] }),
  );
  await assert.rejects(run, /unknown source/);
  fetch.mock.mockImplementationOnce(() =>
    Response.json({ status: "incomplete", output: [] }),
  );
  await assert.rejects(run, /did not complete/);
  fetch.mock.mockImplementationOnce(() =>
    Response.json({
      status: "completed",
      output: [
        { type: "message", role: "assistant", content: [{ type: "refusal" }] },
      ],
    }),
  );
  await assert.rejects(run, /did not return draft text/);
  fetch.mock.mockImplementationOnce(
    () => new Response("sensitive upstream details", { status: 401 }),
  );
  await assert.rejects(run, {
    message: "OpenAI draft request failed (HTTP 401).",
  });
});
