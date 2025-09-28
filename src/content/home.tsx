import { SiNextdotjs, SiReact, SiTailwindcss, SiTypescript } from "react-icons/si";
import type { LogoLoopProps } from "../components/LogoLoop";

export type NavItem = {
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Solutions", href: "#solutions" },
  { label: "Approach", href: "#approach" },
  { label: "Contact", href: "#contact" },
];

export const statHighlights = [
  {
    value: "100%",
    label: "Private Deployment",
    blurb: "Run inside your secured environment with zero data leakage.",
  },
  {
    value: "4",
    label: "Agent Archetypes",
    blurb: "Strategists, copilots, observers, and executors orchestrated together.",
  },
  {
    value: "24h",
    label: "Traceability",
    blurb: "Audit every action and decision with live reporting and guardrails.",
  },
];

export const capabilityCards = [
  {
    title: "Laser Focused Execution",
    description:
      "We stitch retrieval, reasoning, and human approvals into precise routings that mirror your organisation.",
    points: [
      "Adaptive multi-agent pipelines",
      "Latency-aware orchestration",
      "Realtime safeguards & fallbacks",
    ],
  },
  {
    title: "Enterprise-Grade Privacy",
    description:
      "From isolated VPC deployments to encrypted memory stores, Async agents inherit your compliance posture.",
    points: [
      "SOC2-ready operational playbooks",
      "Secrets never leave your stack",
      "Granular policy management",
    ],
  },
  {
    title: "Measurable Outcomes",
    description:
      "Design partners see cycle times shrink in weeks, not quarters, with transparent impact metrics from day one.",
    points: [
      "Instrumentation baked into every workflow",
      "Continuous fine-tuning loops",
      "Change management support",
    ],
  },
];

export const processSteps = [
  {
    title: "Discover",
    description:
      "Map critical workflows, define success criteria, and identify the highest-impact agent interventions.",
  },
  {
    title: "Design",
    description:
      "Architect private-first pipelines, guardrails, and knowledge strategy aligned with your internal systems.",
  },
  {
    title: "Deploy",
    description:
      "Ship a production-ready agent in weeks with integrated monitoring and human-in-the-loop controls.",
  },
  {
    title: "Scale",
    description:
      "Expand to new teams and use-cases through continuous tuning, analytics, and capability rollouts.",
  },
];

export const techLogos: LogoLoopProps["logos"] = [
  { node: <SiReact className="h-10 w-10" />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs className="h-10 w-10" />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiTypescript className="h-10 w-10" />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiTailwindcss className="h-10 w-10" />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
];
