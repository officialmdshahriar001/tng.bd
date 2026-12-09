import { openAI } from "../server/openai.ts";
import { prepareDraft } from "../server/workflows.ts";

try {
  if (process.stdin.isTTY)
    throw new Error(
      "Pipe a short UTF-8 editorial brief into npm run --silent ai:draft.",
    );
  if (process.env.TNG_AI_PROVIDER !== "openai")
    throw new Error("Set TNG_AI_PROVIDER=openai in the private runner.");
  process.stdin.setEncoding("utf8");
  let brief = "";
  for await (const chunk of process.stdin) {
    brief += chunk;
    if (brief.length > 12000)
      throw new Error("The editorial brief exceeds 12000 characters.");
  }
  const proposal = await prepareDraft(new Map([["openai", openAI]]), brief);
  process.stdout.write(JSON.stringify(proposal, null, 2) + "\n");
} catch (error) {
  console.error(
    error instanceof Error ? error.message : "Draft request failed.",
  );
  process.exitCode = 1;
}
