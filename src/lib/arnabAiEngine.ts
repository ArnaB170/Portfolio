import { about, experience, projects, site, skillGroups } from "@/data/portfolio";
import { THEMES, type ThemeId } from "@/data/themes";
import type { GitHubRepo } from "@/lib/github";

export type ResponseWidget =
  | { type: "projects" }
  | { type: "project-detail"; projectSlug: string }
  | { type: "github-repo"; repoName: string }
  | { type: "stack"; highlightedTech?: string }
  | { type: "experience" }
  | { type: "about" }
  | { type: "contact" }
  | { type: "resume" }
  | { type: "theme-switch" }
  | { type: "off-topic" };

export type PrewrittenPrompt = {
  id: string;
  label: string;
  description: string;
  icon: "projects" | "stack" | "experience" | "about" | "contact" | "resume";
  widget: ResponseWidget;
};

export const PREWRITTEN_PROMPTS: PrewrittenPrompt[] = [
  {
    id: "projects",
    label: "Show me Arnab's best projects",
    description: "7 flagship builds with previews, live demos & case studies",
    icon: "projects",
    widget: { type: "projects" },
  },
  {
    id: "stack",
    label: "What is his tech stack?",
    description: "Languages, frontend, backend, AI workflows & deployment",
    icon: "stack",
    widget: { type: "stack" },
  },
  {
    id: "experience",
    label: "Walk me through his experience & education",
    description: "Freelance engineering, BUCC Finance & BRAC University CSE",
    icon: "experience",
    widget: { type: "experience" },
  },
  {
    id: "about",
    label: "Who is Arnab?",
    description: "Background, philosophy, Codeforces & availability",
    icon: "about",
    widget: { type: "about" },
  },
  {
    id: "contact",
    label: "How can I contact or hire him?",
    description: "Direct message form, one-click email & socials",
    icon: "contact",
    widget: { type: "contact" },
  },
  {
    id: "resume",
    label: "Show me his resume",
    description: "Structured summary + instant PDF view & download",
    icon: "resume",
    widget: { type: "resume" },
  },
];

export type AiResolution = {
  reply: string;
  widget: ResponseWidget;
  isOffTopic?: boolean;
};

function norm(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

const PROJECT_ALIASES: Record<string, string[]> = {
  "meraki-coffee-house": ["meraki", "coffee", "coffee house", "meraki170"],
  citytrace: ["citytrace", "city trace", "crafty thieves", "civic", "builders summit"],
  "terrafusion-flameatlas": [
    "terrafusion",
    "terra fusion",
    "flameatlas",
    "flame atlas",
    "nasa",
    "space apps",
    "nasaterra",
  ],
  autoaudit: ["autoaudit", "auto audit", "receipt", "oca", "bucc finance"],
  "offline-ai-flight-surgeon": ["flight surgeon", "offline ai", "medical", "triage"],
  "live-stock-market-simulator": ["stock simulator", "stock market", "trading simulator", "stocks"],
  "red-ink-drift": ["red ink", "red ink drift", "arcade", "grading pen"],
};

const ALL_SKILLS = skillGroups.flatMap((g) => g.items);

export function resolveArnabAiQuery(
  rawInput: string,
  themeId: ThemeId,
  repos: GitHubRepo[],
  offTopicCounter: number,
): AiResolution {
  const input = rawInput.trim();
  const q = input.toLowerCase();
  const nq = norm(input);

  // 1. Exact pre-written question check
  const exactPrewritten = PREWRITTEN_PROMPTS.find(
    (p) => norm(p.label) === nq,
  );
  if (exactPrewritten) {
    return buildIntentResponse(exactPrewritten.widget, themeId);
  }

  // 2. Theme switching request
  if (
    /\b(switch theme|change theme|other theme|themes|naruto|itachi|zoro|lelouch|sasuke)\b/.test(
      nq,
    )
  ) {
    return {
      reply: `You can switch between Naruto, Itachi, Zoro, Lelouch, and Sasuke anytime — each transforms the palette, atmosphere, and animations across ${projects.length} featured builds.`,
      widget: { type: "theme-switch" },
    };
  }

  // 3. Specific featured project match
  for (const project of projects) {
    const aliases = PROJECT_ALIASES[project.slug] || [];
    const matched =
      nq === norm(project.title) ||
      nq.includes(norm(project.slug)) ||
      (project.repoName && nq.includes(norm(project.repoName))) ||
      aliases.some((alias) => nq.includes(alias));

    if (matched) {
      return {
        reply: `${project.title} (${project.category}) — ${project.pitch}`,
        widget: { type: "project-detail", projectSlug: project.slug },
      };
    }
  }

  // 4. Specific GitHub repository match (from all public repos)
  for (const repo of repos) {
    const rn = norm(repo.name);
    if (rn.length >= 3 && (nq === rn || nq.includes(rn) || q.includes(repo.name.toLowerCase()))) {
      return {
        reply: `Here is ${repo.fullName} from Arnab's GitHub${repo.language ? ` (${repo.language})` : ""}.`,
        widget: { type: "github-repo", repoName: repo.name },
      };
    }
  }

  // 5. Resume / CV
  if (/\b(resume|cv|curriculum vitae|pdf|download)\b/.test(nq)) {
    return buildIntentResponse({ type: "resume" }, themeId);
  }

  // 6. Contact / Hire / Email / Socials
  if (
    /\b(contact|hire|hiring|reach|email|mail|message|freelance|collaborate|linkedin|available|availability|status)\b/.test(
      nq,
    )
  ) {
    return buildIntentResponse({ type: "contact" }, themeId);
  }

  // 7. Experience / Education / BRAC / BUCC / IEEE
  if (
    /\b(experience|work history|education|degree|university|brac|bracu|bucc|ieee|club|thesis|role|roles|intern|internship)\b/.test(
      nq,
    )
  ) {
    return buildIntentResponse({ type: "experience" }, themeId);
  }

  // 8. Projects / Portfolio / GitHub general
  if (
    /\b(project|projects|work|portfolio|builds|built|apps|github|repo|repos|repository|repositories|demo|case study|featured)\b/.test(
      nq,
    )
  ) {
    return buildIntentResponse({ type: "projects" }, themeId);
  }

  // 9. Specific tech or general stack query
  const matchedSkill = ALL_SKILLS.find((skill) => {
    const tokens = norm(skill)
      .split(" ")
      .filter((t) => t.length >= 2);
    return tokens.some((token) => nq.split(" ").includes(token));
  });

  if (matchedSkill) {
    return {
      reply: `Yes — ${matchedSkill} is part of Arnab's core engineering toolkit. Here is his full stack & capabilities matrix:`,
      widget: { type: "stack", highlightedTech: matchedSkill },
    };
  }

  if (
    /\b(stack|tech|technology|technologies|skills|skill|languages|language|framework|frameworks|tools|frontend|backend|database|ai|deployment)\b/.test(
      nq,
    )
  ) {
    return buildIntentResponse({ type: "stack" }, themeId);
  }

  // 10. About / Who / Bio / Codeforces / Location / Greeting
  if (
    /\b(who|about|arnab|bio|background|location|dhaka|bangladesh|codeforces|catacomb|hello|hi|hey|introduce|yourself|what can you do)\b/.test(
      nq,
    )
  ) {
    return buildIntentResponse({ type: "about" }, themeId);
  }

  // 11. Out-of-context fallback with character-themed humor
  const replies = THEMES[themeId].offTopicReplies;
  const reply = replies[offTopicCounter % replies.length];
  return {
    reply,
    widget: { type: "off-topic" },
    isOffTopic: true,
  };
}

function buildIntentResponse(widget: ResponseWidget, themeId: ThemeId): AiResolution {
  const theme = THEMES[themeId];
  switch (widget.type) {
    case "projects":
      return {
        reply: `Here are Arnab's ${projects.length} flagship projects — highlighted with the ${theme.effectName} effect. Open any Case Study or inspect the rest of his public GitHub repositories in the left sidebar.`,
        widget,
      };
    case "stack":
      return {
        reply:
          "Arnab works across the full stack — TypeScript, Next.js, React, Python, Node.js, Supabase/Firebase, and production Gemini AI workflows.",
        widget,
      };
    case "experience":
      return {
        reply: `Arnab combines freelance client shipping with leadership at ${experience[1].org} and his B.Sc. in Computer Science & Engineering at BRAC University.`,
        widget,
      };
    case "about":
      return {
        reply: `${site.name} is a ${site.role} based in ${site.location}. "${about.lead}"`,
        widget,
      };
    case "contact":
      return {
        reply: `${site.status}. Send a message directly below, copy ${site.email} in one click, or connect via GitHub, LinkedIn, and Codeforces.`,
        widget,
      };
    case "resume":
      return {
        reply:
          "Here is Arnab Sen's resume snapshot along with direct view and PDF download links.",
        widget,
      };
    default:
      return {
        reply: site.description,
        widget,
      };
  }
}
