// Public design overview. Do not disclose internal infrastructure, credentials or private repositories.
export const architectureLayers = [
  { name: "Experience & access", purpose: "Operator-facing dashboards and role-scoped interfaces connect people to business processes.", control: "Authenticate operators and limit access by responsibility." },
  { name: "Business data", purpose: "Versioned product, inventory, order and operational records form the shared source of truth.", control: "Validate inputs and retain provenance and revision history." },
  { name: "Events & workflows", purpose: "Business events are normalized and coordinated through repeatable workflow steps.", control: "Use retry limits, idempotency and exception review." },
  { name: "AI assistance", purpose: "A provider-independent interface can prepare drafts, classifications and recommendations from reviewed context.", control: "No direct publishing, spending or material write authority." },
  { name: "Approval & execution", purpose: "Authorized people review proposed actions; approved automation executes within defined scope.", control: "Bind approval to the exact action and revision before execution." },
  { name: "Audit & resilience", purpose: "Capture the outcome and supporting decision record; surface exceptions for human review.", control: "Separate environments and design for versioned recovery." },
] as const;
export const architectureExample = [
  ["Record an event", "Identify the product variant, source, proposed change and revision."],
  ["Review evidence", "Validate the source and compare the new information with the current approved record."],
  ["Prepare a recommendation", "A workflow or AI assistant may summarize the implications; it cannot approve the change."],
  ["Obtain authorization", "An authorized human approves or rejects the exact proposed revision."],
  ["Execute and audit", "If approved, a scoped automation applies the change once and records the result. Exceptions return to human review."],
] as const;

// High-level engineering stack; no deployment topology, endpoints, secrets or private source links.
export const architectureStack = [
  ["Application interface", "Next.js · TypeScript"],
  ["Business service layer", "NestJS · Node.js"],
  ["Data persistence", "PostgreSQL · Prisma"],
  ["Asynchronous workflows", "Redis · BullMQ"],
  ["AI integration", "Provider-independent adapter · controlled draft generation"],
  ["Development delivery", "Versioned source · CI · isolated review environments"],
] as const;
