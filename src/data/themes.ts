export type ThemeId = "naruto" | "itachi" | "zoro" | "lelouch" | "sasuke";

export type ThemeDefinition = {
  id: ThemeId;
  name: string;
  fullName: string;
  motif: string;
  kanjiLabel: string;
  effectName: string;
  loadingPhrase: string;
  tagline: string;
  greetingSub: string;
  accent: string;
  secondary: string;
  bg: string;
  surface: string;
  surface2: string;
  accentRgb: string;
  secondaryRgb: string;
  fgOnAccent: string;
  offTopicReplies: readonly string[];
};

export const THEME_STORAGE_KEY = "arnab_ai_theme";

export const THEMES: Record<ThemeId, ThemeDefinition> = {
  naruto: {
    id: "naruto",
    name: "Naruto",
    fullName: "Naruto Uzumaki",
    motif: "Kurama Ember",
    kanjiLabel: "螺旋 · Rasen",
    effectName: "Chakra Flame",
    loadingPhrase: "Channeling Chakra...",
    tagline: "Relentless forward momentum — warm Kurama ember accents and flickering chakra fire.",
    greetingSub: "Kurama Ember active — fueled by relentless iteration and live-shipped builds.",
    accent: "#F59E0B",
    secondary: "#EA580C",
    bg: "#0B0805",
    surface: "#140F0A",
    surface2: "#1B140D",
    accentRgb: "245, 158, 11",
    secondaryRgb: "234, 88, 12",
    fgOnAccent: "#0B0805",
    offTopicReplies: [
      "Even a hundred Shadow Clones couldn't find that in Arnab's portfolio! Ask me about his shipped projects, tech stack, or how to hire him instead.",
      "Believe it — I only train on Arnab's engineering work, experience, and resume. Pick one of the portfolio topics below and let's keep moving forward!",
      "That question went way outside Konoha's borders. Try asking about CityTrace, TerraFusion, AutoAudit, or Arnab's full-stack skills.",
      "Not enough chakra for random trivia! Ask me about Arnab's builds, BRAC University background, or open his resume.",
    ],
  },
  itachi: {
    id: "itachi",
    name: "Itachi",
    fullName: "Itachi Uchiha",
    motif: "Mangekyō Crimson",
    kanjiLabel: "月読 · Tsukuyomi",
    effectName: "Amaterasu & Crow",
    loadingPhrase: "Weaving Genjutsu...",
    tagline: "Precision under stillness — crimson Mangekyō light, drifting crows, and Amaterasu embers.",
    greetingSub: "Mangekyō Crimson active — every detail verified, zero illusion.",
    accent: "#DC2626",
    secondary: "#F87171",
    bg: "#0A0607",
    surface: "#130B0D",
    surface2: "#1A0F12",
    accentRgb: "220, 38, 38",
    secondaryRgb: "248, 113, 113",
    fgOnAccent: "#FFFFFF",
    offTopicReplies: [
      "You're already under a genjutsu if you think I answer off-topic questions. Focus on what matters here — Arnab's engineering work or resume.",
      "That lies outside my Tsukuyomi. Ask about Arnab's software architecture, shipped systems, or how to reach him.",
      "A crow carried that question away into the mist. Redirect your inquiry to Arnab's projects, skills, or experience.",
      "Illusions aside, I only speak for Arnab Sen's portfolio. Choose a topic below to inspect his real builds.",
    ],
  },
  zoro: {
    id: "zoro",
    name: "Zoro",
    fullName: "Roronoa Zoro",
    motif: "Santoryu Emerald",
    kanjiLabel: "三刀流 · Santoryu",
    effectName: "Three-Sword Slash",
    loadingPhrase: "Drawing Three Blades...",
    tagline: "Disciplined steel and edge — emerald Santoryu glow and razor-sharp katana slashes.",
    greetingSub: "Santoryu Emerald active — sharp builds, clean execution, straight to the point.",
    accent: "#10B981",
    secondary: "#34D399",
    bg: "#060A08",
    surface: "#0B130F",
    surface2: "#101B15",
    accentRgb: "16, 185, 129",
    secondaryRgb: "52, 211, 153",
    fgOnAccent: "#060A08",
    offTopicReplies: [
      "Looks like your question got as lost as I do. I only navigate Arnab's projects, tech stack, and experience — let me point you back on course.",
      "Wait, which way did that topic wander off? I only cut through questions about Arnab's code, GitHub repos, and resume.",
      "Wrong island. Ask me about Meraki, CityTrace, TerraFusion, or Arnab's engineering stack instead.",
      "Three-sword style doesn't slice off-topic trivia. Pick one of Arnab's portfolio topics below and I'll stay on track.",
    ],
  },
  lelouch: {
    id: "lelouch",
    name: "Lelouch",
    fullName: "Lelouch vi Britannia",
    motif: "Imperial Geass",
    kanjiLabel: "ZERO · Checkmate",
    effectName: "Geass Sigil Pulse",
    loadingPhrase: "Preparing Checkmate...",
    tagline: "Strategic architecture — royal Geass violet paired with champagne gold chess precision.",
    greetingSub: "Imperial Geass active — every system architected three moves ahead.",
    accent: "#C026D3",
    secondary: "#EAB308",
    bg: "#09060C",
    surface: "#120C17",
    surface2: "#181020",
    accentRgb: "192, 38, 211",
    secondaryRgb: "234, 179, 8",
    fgOnAccent: "#FFFFFF",
    offTopicReplies: [
      "An off-topic move wastes a turn on the board. Redirect your inquiry to Arnab's projects, skills, or contact dossier.",
      "Zero commands focus: that question falls outside the strategic scope of Arnab Sen's portfolio. Inspect his builds or resume instead.",
      "Even Geass won't compel me to answer unrelated trivia. Ask about Arnab's systems architecture, GitHub repositories, or availability.",
      "Consider the board carefully — only questions on Arnab's engineering work, experience, and hiring details lead to checkmate.",
    ],
  },
  sasuke: {
    id: "sasuke",
    name: "Sasuke",
    fullName: "Sasuke Uchiha",
    motif: "Chidori Surge",
    kanjiLabel: "千鳥 · Chidori",
    effectName: "Chidori Lightning",
    loadingPhrase: "Charging Chidori...",
    tagline: "High-voltage restraint — midnight indigo surfaces charged with crisp cyan lightning arcs.",
    greetingSub: "Chidori Surge active — minimal surface, high-frequency engineering.",
    accent: "#6366F1",
    secondary: "#38BDF8",
    bg: "#06070D",
    surface: "#0C0E18",
    surface2: "#121524",
    accentRgb: "99, 102, 241",
    secondaryRgb: "56, 189, 248",
    fgOnAccent: "#FFFFFF",
    offTopicReplies: [
      "Hmph. Irrelevant. I don't waste chakra on off-topic questions — ask about what Arnab actually builds.",
      "That's outside the scope here. Keep it sharp: ask about Arnab's stack, GitHub work, or how to hire him.",
      "Not worth a Chidori. Redirect to Arnab's projects, BRACU background, or resume below.",
      "Skip the noise. If you want to evaluate Arnab as an engineer, ask about his systems or open a case study.",
    ],
  },
};

export const THEME_LIST: ThemeDefinition[] = [
  THEMES.naruto,
  THEMES.itachi,
  THEMES.zoro,
  THEMES.lelouch,
  THEMES.sasuke,
];

export function isThemeId(val: unknown): val is ThemeId {
  return (
    val === "naruto" ||
    val === "itachi" ||
    val === "zoro" ||
    val === "lelouch" ||
    val === "sasuke"
  );
}
