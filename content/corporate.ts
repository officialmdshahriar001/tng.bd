export const corporate = {
  name: "TNG GROUP BD",
  entity: "TNG BD LTD",
  mainOffice: "South Mandra, Vhgyakul, Sreenagar, Munshiganj, Bangladesh",
  email: "ceo@tng.bd",
  positioning:
    "A Bangladesh-focused, technology-enabled business ecosystem being developed around commerce, technology, AI, creativity and disciplined corporate governance.",
  operatingIdea:
    "TNG GROUP BD is building businesses, the technology that connects them, and the governance system that keeps them accountable.",
  mission:
    "Build businesses and the shared technology that connects them under accountable corporate governance.",
  vision:
    "Develop a Bangladesh-focused ecosystem in which commerce, technology and creative enterprise can grow with clear human oversight.",
  founder: {
    name: "MD Shahriar",
    title: "Founder · CEO · Systems Architect",
    areas: [
      "Business",
      "Technology",
      "Artificial intelligence",
      "Automation",
      "Systems architecture",
      "Corporate governance",
      "Creative direction",
    ],
  },
  authority: [
    "Financial decisions",
    "Legal decisions",
    "Business commitments",
    "Production changes",
    "Security-sensitive actions",
    "Irreversible operations",
    "Corporate publishing",
    "Material AI actions",
  ],
  doctrine: "AI assists. Automation executes. TNG BD decides.",
  source: "Founder-supplied corporate specification, 9 December 2026",
};
export const operatingLayers = [
  [
    "Businesses",
    "Commercial and portfolio activity gives the group its operating context.",
  ],
  [
    "Technology",
    "TNG OS is being developed to connect the group’s information and workflows.",
  ],
  [
    "AI & automation",
    "AI assists with analysis. Automation carries out approved steps.",
  ],
  [
    "Governance",
    "Evidence, access policies and review define what may proceed.",
  ],
  [
    "Human decision",
    "The founder and CEO holds final authority over material actions.",
  ],
] as const;
export const authorityModel = [
  [
    "Human authority",
    "People set policy, approval boundaries and accountability.",
  ],
  [
    "AI assistance",
    "AI prepares options and supporting evidence for human review.",
  ],
  ["Automation", "Approved tasks are translated into repeatable steps."],
  ["System execution", "An authorized action runs within its defined scope."],
  [
    "Audit trail",
    "The decision, approval and outcome remain available for review.",
  ],
] as const;
export const technologyFlow = [
  "Data",
  "Events",
  "Orchestration",
  "AI",
  "Automation",
  "Human approval",
  "Execution",
  "Audit",
];
export const aiRoles = [
  ["Control", "Defines the scope of a request."],
  ["Orchestration", "Coordinates tasks and their dependencies."],
  ["Engineering", "Prepares implementation proposals."],
  ["Review", "Examines work against the brief."],
  ["Validation", "Checks evidence and expected outcomes."],
  ["Live operations", "Assists human operators with observations."],
  ["Documentation", "Drafts records for review."],
  ["Stress testing", "Explores failure scenarios before approval."],
];
export const governanceMatrix = [
  [
    "Evidence before claim",
    "Keep public claims traceable.",
    "Source references and verification dates.",
    "Review the evidence before release.",
  ],
  [
    "Approval before material action",
    "Preserve corporate authority.",
    "A recorded approval bound to an action.",
    "An authorized person approves or rejects.",
  ],
  [
    "Least privilege",
    "Limit access to the work at hand.",
    "Role-scoped permissions.",
    "An owner reviews access grants.",
  ],
  [
    "Idempotent operations",
    "Avoid duplicate effects.",
    "Stable operation keys and retry checks.",
    "Review exceptional retries.",
  ],
  [
    "Audit logs",
    "Make actions attributable.",
    "Record actor, approval and outcome.",
    "Investigate exceptions.",
  ],
  [
    "Rollback and recovery",
    "Recover a known state.",
    "Versioned records and releases.",
    "Authorize and verify recovery.",
  ],
  [
    "Security by design",
    "Protect information and systems.",
    "Validate inputs and isolate secrets.",
    "Review sensitive changes.",
  ],
  [
    "Separate environments",
    "Protect production from development changes.",
    "Distinct preview and production configurations.",
    "Approve promotion to production.",
  ],
  [
    "Canonical sources",
    "Keep published records consistent.",
    "Versioned corporate data and evidence.",
    "Resolve conflicting records before publication.",
  ],
  [
    "Claim integrity",
    "Prevent fabricated public disclosures.",
    "Require sources for metrics, partnerships, financial figures and deployment claims.",
    "Withhold unsupported claims.",
  ],
];
