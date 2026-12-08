import "server-only";

// Inputs for these ports come from an authenticated service, never from a client role claim.
export interface Principal {
  id: string;
  kind: "human" | "service";
  roles: ReadonlySet<"editor" | "reviewer" | "approver" | "publisher">;
}
export type Stage = "draft" | "review" | "approved" | "published";
export interface Revision {
  id: string;
  version: number;
  stage: Stage;
  authorId: string;
  evidence: readonly string[];
  approvedBy?: string;
  contentHash: string;
  approvedHash?: string;
}
export interface Transition {
  actorId: string;
  source: Revision;
  next: Revision;
  action: "review" | "approve" | "publish";
}
export interface RevisionStore {
  // In one transaction: compare the expected version, persist the immutable revision,
  // and append its audit event. Re-publishing an older revision goes through review.
  commit(change: Transition): Promise<void>;
}
export async function advance(
  store: RevisionStore,
  actor: Principal,
  record: Revision,
  action: Transition["action"],
) {
  const rule = {
    review: { from: "draft", to: "review", role: "editor" },
    approve: { from: "review", to: "approved", role: "approver" },
    publish: { from: "approved", to: "published", role: "publisher" },
  } as const;
  const step = rule[action];
  if (
    actor.kind !== "human" ||
    !actor.roles.has(step.role) ||
    record.stage !== step.from
  )
    throw new Error("Transition denied");
  if (!record.contentHash || !record.evidence.some((item) => item.trim()))
    throw new Error("Evidence and revision hash required");
  if (
    action === "publish" &&
    (!record.approvedBy || record.approvedHash !== record.contentHash)
  )
    throw new Error("Revision needs approval");
  const next: Revision = {
    ...record,
    version: record.version + 1,
    stage: step.to,
  };
  if (action === "approve") {
    next.approvedBy = actor.id;
    next.approvedHash = record.contentHash;
  }
  await store.commit({ actorId: actor.id, source: record, next, action });
}
export interface AIProvider {
  propose(brief: string): Promise<{ draft: string; evidence: string[] }>;
}
export type ProviderRegistry = ReadonlyMap<string, AIProvider>;
// Only an operator-configured provider can generate drafts. Providers have no execution port.
export async function prepareDraft(registry: ProviderRegistry, brief: string) {
  const provider = registry.get(process.env.TNG_AI_PROVIDER ?? "");
  const input = brief.trim();
  if (!provider || !input || input.length > 12000)
    throw new Error("Draft request unavailable");
  const result = await provider.propose(input);
  if (
    typeof result.draft !== "string" ||
    !result.draft.trim() ||
    !Array.isArray(result.evidence) ||
    !result.evidence.every((e) => typeof e === "string")
  )
    throw new Error("Invalid provider proposal");
  return {
    stage: "draft" as const,
    draft: result.draft,
    evidence: result.evidence,
  };
}
