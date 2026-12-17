export type GitHubRepo = {
  name: string;
  fullName: string;
  htmlUrl: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  fork: boolean;
  stargazersCount: number;
  updatedAt: string;
};

type GitHubApiRepo = {
  name?: string;
  full_name?: string;
  html_url?: string;
  description?: string | null;
  homepage?: string | null;
  language?: string | null;
  fork?: boolean;
  stargazers_count?: number;
  updated_at?: string;
};

export const FALLBACK_GITHUB_REPOS: GitHubRepo[] = [
  {
    name: "Do-It",
    fullName: "ArnaB170/Do-It",
    htmlUrl: "https://github.com/ArnaB170/Do-It",
    description: null,
    homepage: "https://doit-pink.vercel.app",
    language: "TypeScript",
    fork: false,
    stargazersCount: 0,
    updatedAt: "2026-12-16T00:00:00Z",
  },
  {
    name: "Crafty_Thieves170",
    fullName: "ArnaB170/Crafty_Thieves170",
    htmlUrl: "https://github.com/ArnaB170/Crafty_Thieves170",
    description: "AI-assisted civic transparency platform with 3D district explorer and evidence-bound investigations.",
    homepage: "https://crafty-thieves.vercel.app",
    language: "TypeScript",
    fork: false,
    stargazersCount: 0,
    updatedAt: "2026-12-08T00:00:00Z",
  },
  {
    name: "Meraki-coffee-shop",
    fullName: "ArnaB170/Meraki-coffee-shop",
    htmlUrl: "https://github.com/ArnaB170/Meraki-coffee-shop",
    description: "Scroll-driven commercial website and brand identity for Meraki Coffee House.",
    homepage: "https://meraki170.netlify.app",
    language: "HTML",
    fork: false,
    stargazersCount: 0,
    updatedAt: "2026-12-07T00:00:00Z",
  },
  {
    name: "Portfolio",
    fullName: "ArnaB170/Portfolio",
    htmlUrl: "https://github.com/ArnaB170/Portfolio",
    description: "Personal portfolio engineered as Arnab AI with character-driven theme engines.",
    homepage: "https://portfolio-arnab-50dc.vercel.app",
    language: "TypeScript",
    fork: false,
    stargazersCount: 0,
    updatedAt: "2026-12-08T00:00:00Z",
  },
  {
    name: "auto-audit",
    fullName: "ArnaB170/auto-audit",
    htmlUrl: "https://github.com/ArnaB170/auto-audit",
    description: "Automated receipt and event billing verification tool for BUCC Finance.",
    homepage: "https://auto-audit-srht.onrender.com",
    language: "Python",
    fork: false,
    stargazersCount: 0,
    updatedAt: "2026-12-08T00:00:00Z",
  },
  {
    name: "Crafty-Thieves",
    fullName: "ArnaB170/Crafty-Thieves",
    htmlUrl: "https://github.com/ArnaB170/Crafty-Thieves",
    description: "Team repository for CityTrace civic transparency build.",
    homepage: "https://citytrace-nine.vercel.app",
    language: "TypeScript",
    fork: true,
    stargazersCount: 0,
    updatedAt: "2026-12-07T00:00:00Z",
  },
  {
    name: "Red_Ink_Drift",
    fullName: "ArnaB170/Red_Ink_Drift",
    htmlUrl: "https://github.com/ArnaB170/Red_Ink_Drift",
    description: "Browser arcade survival game built with vanilla JavaScript, HTML5 Canvas, and Web Audio API.",
    homepage: "https://arnab170.github.io/Red_Ink_Drift/",
    language: "HTML",
    fork: false,
    stargazersCount: 0,
    updatedAt: "2026-12-07T00:00:00Z",
  },
  {
    name: "stock-simulator",
    fullName: "ArnaB170/stock-simulator",
    htmlUrl: "https://github.com/ArnaB170/stock-simulator",
    description: "Real-time campus event stock trading simulator synced via Firebase.",
    homepage: "https://stock-simulator-rouge-phi.vercel.app",
    language: "TypeScript",
    fork: false,
    stargazersCount: 0,
    updatedAt: "2026-12-07T00:00:00Z",
  },
  {
    name: "terrafusion-api-docs",
    fullName: "ArnaB170/terrafusion-api-docs",
    htmlUrl: "https://github.com/ArnaB170/terrafusion-api-docs",
    description: "Interactive OpenAPI / Swagger documentation deployed for TerraFusion.",
    homepage: "https://terrafusion-api-docs.vercel.app",
    language: "HTML",
    fork: false,
    stargazersCount: 0,
    updatedAt: "2026-12-07T00:00:00Z",
  },
  {
    name: "TerraFusion",
    fullName: "ArnaB170/TerraFusion",
    htmlUrl: "https://github.com/ArnaB170/TerraFusion",
    description: "FlameAtlas / TerraFusion — NASA Space Apps Challenge 2026 microgravity fire safety platform.",
    homepage: "https://nasaterra.vercel.app",
    language: "HTML",
    fork: true,
    stargazersCount: 0,
    updatedAt: "2026-12-08T00:00:00Z",
  },
  {
    name: "nasa-space-app-own-work",
    fullName: "ArnaB170/nasa-space-app-own-work",
    htmlUrl: "https://github.com/ArnaB170/nasa-space-app-own-work",
    description: null,
    homepage: null,
    language: "JavaScript",
    fork: false,
    stargazersCount: 0,
    updatedAt: "2026-11-01T00:00:00Z",
  },
  {
    name: "Infinite-world-car-game",
    fullName: "ArnaB170/Infinite-world-car-game",
    htmlUrl: "https://github.com/ArnaB170/Infinite-world-car-game",
    description:
      "This is a game where you can drive your car as long as you can and there is enemies who is going to kill you and you have to shoot them down.",
    homepage: null,
    language: "Python",
    fork: false,
    stargazersCount: 0,
    updatedAt: "2026-10-01T00:00:00Z",
  },
  {
    name: "CSE-370-project-Student-Hub",
    fullName: "ArnaB170/CSE-370-project-Student-Hub",
    htmlUrl: "https://github.com/ArnaB170/CSE-370-project-Student-Hub",
    description: null,
    homepage: null,
    language: "PHP",
    fork: false,
    stargazersCount: 0,
    updatedAt: "2026-09-01T00:00:00Z",
  },
  {
    name: "worldcup-quiz-game",
    fullName: "ArnaB170/worldcup-quiz-game",
    htmlUrl: "https://github.com/ArnaB170/worldcup-quiz-game",
    description: "A simple quiz game to use on the club fare.",
    homepage: "https://arnab170.github.io/worldcup-quiz-game/",
    language: "HTML",
    fork: false,
    stargazersCount: 0,
    updatedAt: "2026-08-01T00:00:00Z",
  },
  {
    name: "building-portal-prototype",
    fullName: "ArnaB170/building-portal-prototype",
    htmlUrl: "https://github.com/ArnaB170/building-portal-prototype",
    description: null,
    homepage: null,
    language: "JavaScript",
    fork: false,
    stargazersCount: 0,
    updatedAt: "2026-07-01T00:00:00Z",
  },
  {
    name: "Demo-repo",
    fullName: "ArnaB170/Demo-repo",
    htmlUrl: "https://github.com/ArnaB170/Demo-repo",
    description: "Demo for github learning.",
    homepage: null,
    language: null,
    fork: false,
    stargazersCount: 0,
    updatedAt: "2026-06-01T00:00:00Z",
  },
  {
    name: "arnabdemo",
    fullName: "ArnaB170/arnabdemo",
    htmlUrl: "https://github.com/ArnaB170/arnabdemo",
    description: "This is my first Git Repository",
    homepage: null,
    language: null,
    fork: false,
    stargazersCount: 0,
    updatedAt: "2026-05-01T00:00:00Z",
  },
  {
    name: "Arnab-",
    fullName: "ArnaB170/Arnab-",
    htmlUrl: "https://github.com/ArnaB170/Arnab-",
    description: null,
    homepage: null,
    language: null,
    fork: false,
    stargazersCount: 0,
    updatedAt: "2026-04-01T00:00:00Z",
  },
];

export async function getGitHubRepos(): Promise<GitHubRepo[]> {
  try {
    const res = await fetch(
      "https://api.github.com/users/ArnaB170/repos?per_page=100&sort=updated",
      {
        headers: {
          "User-Agent": "Arnab-Portfolio-AI",
          Accept: "application/vnd.github+json",
        },
        next: { revalidate: 3600 },
      },
    );

    if (!res.ok) return FALLBACK_GITHUB_REPOS;
    const raw = (await res.json()) as unknown;
    if (!Array.isArray(raw) || raw.length === 0) return FALLBACK_GITHUB_REPOS;

    return (raw as GitHubApiRepo[])
      .filter((r): r is GitHubApiRepo & { name: string; html_url: string } =>
        Boolean(r.name && r.html_url),
      )
      .map((r) => ({
        name: r.name,
        fullName: r.full_name || `ArnaB170/${r.name}`,
        htmlUrl: r.html_url,
        description: r.description ?? null,
        homepage: r.homepage && r.homepage.trim() ? r.homepage.trim() : null,
        language: r.language ?? null,
        fork: Boolean(r.fork),
        stargazersCount: r.stargazers_count ?? 0,
        updatedAt: r.updated_at ?? "",
      }));
  } catch {
    return FALLBACK_GITHUB_REPOS;
  }
}
