import { retainPriorityOptIns } from './portfolio-policy.js';

export interface ProjectConfig {
  name: string;
  repo: string;
  hasCI: boolean;
  stack: 'nextjs' | 'fastify' | 'astro' | 'dotnet' | 'node' | 'unknown';
  hasQodo: boolean;
  hasClaude: boolean;
  hasSelfHealing: boolean;
  hasHusky: boolean;
  hasRenovate: boolean;
  hasGitleaks: boolean;
  hasLighthouse: boolean;
  hasLinkChecker: boolean;
  vercel: boolean;
  healingState?: 'discovered' | 'monitored' | 'healing_supervised' | 'healing_graduated' | 'paused';
  hidden?: boolean;
  productionUrl?: string;
  testFramework?: 'vitest' | 'xunit' | 'jest' | 'none';
  hasTests?: boolean;
  ciWorkflow?: string; // CI workflow filename, default 'ci.yml'
}

export interface CoverageThresholds {
  services: number;
  global: number;
  ratchet: boolean;
}

export interface ClaudeReviewConfig {
  maxReviewsPerDay: number;
  enabledRepos: string[];
  model: string;
}

export const COVERAGE_THRESHOLDS: CoverageThresholds = {
  services: 80,
  global: 60,
  ratchet: true,
};

export const CLAUDE_REVIEW_CONFIG: ClaudeReviewConfig = {
  maxReviewsPerDay: 20,
  enabledRepos: retainPriorityOptIns([
    'thonyAGP/CasaSync',
    'thonyAGP/livret-au-marais',
    'thonyAGP/au-marais',
    'thonyAGP/ClubMedRoomAssignment',
    'thonyAGP/LecteurMagic',
  ]),
  model: 'claude-opus-5-5',
};

// Total = 100. noDuplication + noCriticalFindings come from the weekly
// central scan (data/central-scan-latest.json); repos score 0 on those
// dimensions until their first central scan has run.
export const QUALITY_WEIGHTS = {
  ciPasses: 15,
  coverageAboveThreshold: 15,
  prettierClean: 5,
  eslintZeroWarnings: 10,
  branchProtection: 10,
  depsUpToDate: 10,
  noSecrets: 15,
  noDuplication: 10,
  noCriticalFindings: 10,
} as const;

export const KNOWN_PROJECTS: ProjectConfig[] = [
  {
    name: 'DevOps-Factory',
    repo: 'thonyAGP/DevOps-Factory',
    hasCI: true,
    stack: 'node',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: true,
    hasHusky: true,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
    healingState: 'healing_graduated',
    testFramework: 'none',
    ciWorkflow: 'factory-ci.yml',
  },
  {
    name: 'ClubMedRoomAssignment',
    repo: 'thonyAGP/ClubMedRoomAssignment',
    hasCI: true,
    stack: 'dotnet',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: true,
    hasHusky: true,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
    healingState: 'paused',
    hidden: true,
  },
  {
    name: 'CasaSync',
    repo: 'thonyAGP/CasaSync',
    hasCI: true,
    stack: 'nextjs',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: true,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
    healingState: 'healing_graduated',
  },
  {
    name: 'Livret_accueil_Au-Marais',
    repo: 'thonyAGP/livret-au-marais',
    hasCI: true,
    stack: 'nextjs',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: true,
    hasHusky: true,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: true,
    healingState: 'healing_supervised',
  },
  {
    name: 'Site_Au-marais',
    repo: 'thonyAGP/au-marais',
    hasCI: true,
    stack: 'nextjs',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: false,
    hasHusky: true,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: true,
    productionUrl: 'https://au-marais.fr',
  },
  {
    // 2026-10-11: 'lecteur-magic' and 'magic-migration' were two slugs redirecting to this same
    // repo, so Renovate silently skipped it. One entry, the real name (decision: Renovate on,
    // minors and patches automerged like the other repos).
    name: 'LecteurMagic',
    repo: 'thonyAGP/LecteurMagic',
    hasCI: true,
    stack: 'node',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: false,
    hasHusky: true,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
  },
  {
    name: 'API_Claude',
    repo: 'thonyAGP/claude-cli-wrapper',
    hasCI: false,
    stack: 'node',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: false,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
  },
  {
    name: 'MCP_Quota_Claude',
    repo: 'thonyAGP/MCP_Quota_Claude',
    hasCI: false,
    stack: 'node',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: false,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
  },
  {
    name: 'Statusline',
    repo: 'thonyAGP/statusline',
    hasCI: false,
    stack: 'node',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: false,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
  },
  {
    name: 'Site_Greg-Assainissement',
    repo: 'thonyAGP/Site_Greg-Assainissement',
    hasCI: false,
    stack: 'nextjs',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: false,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
  },
  {
    name: 'Site_1970_Plomberie',
    repo: 'thonyAGP/Site_1970_Plomberie',
    hasCI: false,
    stack: 'astro',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: false,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
  },
  {
    name: 'Thumbfast_createur_images',
    repo: 'thonyAGP/Thumbfast',
    hasCI: false,
    stack: 'nextjs',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: false,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
  },
  {
    name: 'Utilitaire_Webapp',
    repo: 'thonyAGP/Utilitaire_Webapp',
    hasCI: false,
    stack: 'nextjs',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: false,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
  },
  {
    name: 'Site_Soraya',
    repo: 'thonyAGP/Site-Soraya',
    hasCI: false,
    stack: 'unknown',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: false,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
  },
  // 2026-10-11: Benchmark_Claude, RemoteDevDashboard and ClaudePilot removed —
  // the repos no longer exist (404 for the owner's token too); they turned
  // Central Renovate red (platform-unknown-error at initRepo) every day.
  {
    name: 'test_codingmenace',
    repo: 'thonyAGP/test_codingmenace',
    hasCI: false,
    stack: 'nextjs',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: false,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
  },
  {
    name: 'Lanceur_Claude',
    repo: 'thonyAGP/claude-launcher',
    hasCI: false,
    stack: 'unknown',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: false,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
  },
  {
    name: 'analyse-negocio',
    repo: 'thonyAGP/analyse-negocio',
    hasCI: false,
    stack: 'unknown',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: false,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
  },
  {
    name: 'SqlConnectionTest',
    repo: 'thonyAGP/SqlConnectionTest',
    hasCI: false,
    stack: 'dotnet',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: false,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
  },
  {
    name: 'Zentra',
    repo: 'thonyAGP/zentra',
    hasCI: true,
    stack: 'nextjs',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: true,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
    healingState: 'paused',
    testFramework: 'vitest',
    hasTests: true,
  },
  {
    name: 'LB2I-Fiscal-Manager',
    repo: 'thonyAGP/LB2I-Fiscal-Manager',
    hasCI: true,
    stack: 'nextjs',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: true,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
    healingState: 'healing_supervised',
  },
  {
    name: 'patrimo',
    repo: 'thonyAGP/patrimo',
    hasCI: false,
    stack: 'node',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: false,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
    healingState: 'discovered',
  },
  {
    name: 'Boxmail_cleaning',
    repo: 'thonyAGP/Boxmail_cleaning',
    hasCI: false,
    stack: 'node',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: false,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
    healingState: 'discovered',
  },
  {
    name: 'jira-tickets',
    repo: 'thonyAGP/jira-tickets',
    hasCI: false,
    stack: 'node',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: false,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
    healingState: 'discovered',
  },
  {
    name: 'FincaScout',
    repo: 'thonyAGP/FincaScout',
    hasCI: true,
    stack: 'node',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: false,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
    healingState: 'discovered',
  },
  {
    name: 'patrimo',
    repo: 'thonyAGP/patrimo',
    hasCI: false,
    stack: 'node',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: false,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
    healingState: 'discovered',
  },
  {
    name: 'Boxmail_cleaning',
    repo: 'thonyAGP/Boxmail_cleaning',
    hasCI: false,
    stack: 'node',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: false,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
    healingState: 'discovered',
  },
  {
    name: 'jira-tickets',
    repo: 'thonyAGP/jira-tickets',
    hasCI: false,
    stack: 'node',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: false,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
    healingState: 'discovered',
  },
  {
    name: 'FincaScout',
    repo: 'thonyAGP/FincaScout',
    hasCI: true,
    stack: 'node',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: false,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
    healingState: 'discovered',
  },
  {
    name: 'Ecosystem-Agent',
    repo: 'thonyAGP/Ecosystem-Agent',
    hasCI: false,
    stack: 'node',
    hasQodo: false,
    hasClaude: false,
    hasSelfHealing: false,
    hasHusky: false,
    hasRenovate: false,
    hasGitleaks: false,
    hasLighthouse: false,
    hasLinkChecker: false,
    vercel: false,
    healingState: 'discovered',
  },
];

export type NotifyEvent =
  | 'pr_created'
  | 'auto_merge'
  | 'circuit_breaker'
  | 'healing_failed'
  | 'healing_verified'
  | 'repo_promoted'
  | 'pattern_degraded';

export interface WebhookConfig {
  url: string; // Discord/Telegram/Slack/custom webhook URL
  events: NotifyEvent[]; // Which events trigger a notification
  enabled: boolean;
}

/**
 * Webhook configuration for push notifications.
 * Set url to your Discord/Telegram/Slack webhook.
 * Use env var FACTORY_WEBHOOK_URL to override at runtime.
 */
export const WEBHOOK_CONFIG: WebhookConfig = {
  url: '', // Set via FACTORY_WEBHOOK_URL env var or hardcode here
  events: ['pr_created', 'auto_merge', 'circuit_breaker', 'healing_failed', 'pattern_degraded'],
  enabled: true,
};

/**
 * Central self-hosted Renovate (.github/workflows/renovate.yml) covers every
 * repo in KNOWN_PROJECTS — no per-repo renovate.json needed.
 */
export const CENTRAL_RENOVATE_ENABLED = true;

export interface RemediationConfig {
  /** Master switch. While false the dispatcher is a no-op. */
  enabled: boolean;
  /** Only these repos may be remediated (empty = none — opt-in safety). */
  enabledRepos: string[];
  /** Repos at or below this grade are eligible (F worst → A best). */
  minGrade: 'F' | 'D' | 'C';
  /** Max remediation agents dispatched per day, across the fleet. */
  maxPerDay: number;
  /** Target-repo workflow the dispatcher triggers. */
  workflowFile: string;
}

/**
 * Autonomous remediation (saut #3): the dispatcher reads the security
 * registry and triggers a bounded coding agent on the worst-graded repos.
 * Disabled and allowlist-empty by default — enabling requires an explicit
 * opt-in plus CLAUDE_CODE_OAUTH_TOKEN + the ai-remediation.yml workflow in
 * each target repo. Guardrails: allowlist, grade gate, daily quota.
 */
export const REMEDIATION_CONFIG: RemediationConfig = {
  // The previous pilot targeted projects outside the owner's current priorities.
  // Keep the dispatcher inert until a priority project is explicitly opted in.
  enabled: false,
  enabledRepos: [],
  minGrade: 'F',
  maxPerDay: 4,
  workflowFile: 'ai-remediation.yml',
};

/**
 * Minutes policy: private repos share one 2000 free-min/month Actions pool,
 * while DevOps-Factory (public) has unlimited free minutes — so the Factory
 * must be the fleet's only real consumer. Only these workflow files may live
 * in a PRIVATE repo; everything else runs centrally (central-scan,
 * central-coverage, central renovate, self-heal, claude-review) or not at
 * all. scan-and-configure enforces this at deploy time;
 * retire-private-workflows purges already-deployed offenders via PRs.
 */
export const PRIVATE_WORKFLOW_ALLOWLIST: readonly string[] = [
  '.github/workflows/ci.yml', // the PR/push test gate (also gates renovate automerge)
  '.github/workflows/auto-merge-deps.yml', // seconds-long; lets central Renovate automerge
  '.github/workflows/ai-remediation.yml', // workflow_dispatch only — inert until dispatched
  '.github/workflows/prisma-migration-check.yml', // path-filtered, rare, real safety net
];

export const GITHUB_OWNER = 'thonyAGP';

export const DASHBOARD_URL = 'https://thonyagp.github.io/DevOps-Factory/';

export const SCAN_CONFIG = {
  cronIntervalHours: 6,
  dashboardRefreshHours: 4,
  ignoredRepos: ['Parametrage_Claude', 'Migration_Pc1_vers_Pc2', '.github'],
  requiredFiles: {
    node: ['package.json'],
    dotnet: ['*.csproj', '*.sln'],
  },
  workflowFiles: {
    ci: 'ci.yml',
    claudeReview: 'claude-review.yml',
    selfHealing: 'self-healing.yml',
    qodoMerge: 'qodo-merge.yml',
    gitleaks: 'gitleaks.yml',
    lighthouse: 'lighthouse.yml',
    linkChecker: 'link-checker.yml',
  },
  productionUrls: [
    { name: 'Site_Au-marais', url: 'https://au-marais.fr' },
    { name: 'Livret_accueil_Au-Marais', url: 'https://livret.au-marais.fr' },
  ],
};
