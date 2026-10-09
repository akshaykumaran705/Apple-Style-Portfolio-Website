import {
  MarkOrchestrate, MarkSafeguard, MarkScale, MarkTenancy,
} from '../components/icons';
import type { IconComponent } from '../components/icons/types';

/**
 * Curated from the project-context notes. Four out of thirty-two repos:
 * the rest are app-builder scaffolds, duplicate snapshots of the same
 * project, tutorial follow-alongs or empty repositories, and putting them
 * on the page would dilute the four that genuinely show engineering depth.
 *
 * Each of these is public, documented, and demonstrates a different
 * competence — systems/Go, AI safety, agentic tooling, data architecture.
 */

export interface Project {
  title: string;
  subtitle: string;
  description: string;
  icon: IconComponent;
  /** Two standout facts, shown as a spec row on the card. */
  metrics: [string, string];
  tags: string[];
  link?: string;
  period: string;
}

export const PROJECTS: Project[] = [
  {
    title: 'Intelligent Autoscaling Control Plane',
    subtitle: 'Dependency-Aware Kubernetes Scaling',
    description:
      "A Go control plane that knows when not to scale. It models the whole workload topology, and when a downstream database is already saturated it issues a concurrency cap instead of more replicas — because scaling out there only amplifies the failure. Live metrics are overlaid with a Holt-Winters forecast, and every decision is explained in JSON against versioned OPA Rego policies.",
    icon: MarkScale,
    metrics: ['41 Go integration tests', '26 Playwright E2E tests'],
    tags: ['Go', 'TimescaleDB', 'Temporal', 'NATS JetStream', 'OPA', 'Next.js', 'Prometheus'],
    link: 'https://github.com/akshaykumaran705/auto-scaling-system',
    period: 'Apr 2026',
  },
  {
    title: 'Project Odyssey',
    subtitle: 'Clinical Reasoning with Deterministic Guardrails',
    description:
      'A clinical decision-support system where a locally-served MedGemma model analyses cases — and a custom hallucination-detection engine fact-checks every claim it makes against the case evidence before anyone sees it. Unsupported evidence is a hard error, unsupported rationale a warning, and each analysis carries a groundedness score that strict mode can gate on.',
    icon: MarkSafeguard,
    metrics: ['32% fewer hallucinations', '40% faster preprocessing'],
    tags: ['Python', 'FastAPI', 'Next.js', 'PostgreSQL', 'MedGemma', 'Whisper', 'MinIO'],
    link: 'https://github.com/akshaykumaran705/ProjectOdyssey',
    period: 'Jan 2026 — Mar 2026',
  },
  {
    title: 'FlowPilot',
    subtitle: 'AI-Driven Developer Workday Orchestrator',
    description:
      'An AI planning engine that pulls GitHub, Jira and Calendar into one conflict-free day, then defends it: incoming issues, PR assignments and Slack mentions are classified URGENT / LATER / IGNORE and the plan reshuffles around them. Built on MCP servers so the model reaches external systems without ever holding the API keys.',
    icon: MarkOrchestrate,
    metrics: ['30% utilisation gain', 'Sub-150ms context sync'],
    tags: ['TypeScript', 'Node.js', 'Express', 'MCP', 'Google Gemini', 'Firebase RTDB'],
    link: 'https://github.com/akshaykumaran705/FlowPilot',
    period: 'Sep 2025 — Dec 2025',
  },
  {
    title: 'RetailSync',
    subtitle: 'Secure Multi-Tenant Retail Data Architecture',
    description:
      'A SaaS retail database where many stores share one PostgreSQL instance and still cannot see each other: tenant isolation is enforced in the database itself through Row-Level Security and RBAC rather than in application code. Debezium reads the write-ahead log and streams changes through Kafka into MongoDB for analytics and fraud detection.',
    icon: MarkTenancy,
    metrics: ['Row-Level Security isolation', 'Debezium CDC → Kafka → Mongo'],
    tags: ['PostgreSQL', 'PL/pgSQL', 'Kafka', 'Debezium', 'MongoDB', 'RLS / RBAC'],
    link: 'https://github.com/akshaykumaran705/RetailSync-Secure-Multi-Tenant-Real-Time-Retail-Database-Architecture',
    period: 'Apr 2025 — Aug 2025',
  },
];
