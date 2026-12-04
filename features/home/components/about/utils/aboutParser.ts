import type { AboutData } from "@/lib/data/cached-queries";

const DEFAULT_PARAGRAPHS = [
  "I'm a developer studying Computer Science and IT, blending tech expertise with a musical touch for a harmonious approach to problem-solving.",
  "Join me on this epic quest through the binary jungles and digital dungeons!",
];

const DEFAULT_TOP_SKILLS = ["TypeScript", "Rust", "Go"];
const DEFAULT_INTERESTS = ["Coding", "Travelling", "Music"];

export interface AboutResumeItem {
  label: string;
  iconType: "devicon" | "material";
  iconValue: string;
  iconClass: string;
}

export interface ParsedAboutResume {
  paragraphs: string[];
  topSkills: AboutResumeItem[];
  interests: AboutResumeItem[];
}

const SKILL_ICON_MAP: Record<string, Omit<AboutResumeItem, "label">> = {
  typescript: {
    iconType: "devicon",
    iconValue: "devicon-typescript-plain colored",
    iconClass: "text-xl leading-none",
  },
  rust: {
    iconType: "devicon",
    iconValue: "devicon-rust-original",
    iconClass: "text-xl leading-none text-orange-700 dark:text-orange-400",
  },
  go: {
    iconType: "devicon",
    iconValue: "devicon-go-original-wordmark colored",
    iconClass: "text-2xl leading-none",
  },
};

const INTEREST_ICON_MAP: Record<string, Omit<AboutResumeItem, "label">> = {
  coding: {
    iconType: "material",
    iconValue: "code",
    iconClass: "text-xl leading-none text-primary-600 dark:text-primary-400",
  },
  travelling: {
    iconType: "material",
    iconValue: "flight_takeoff",
    iconClass: "text-xl leading-none text-primary-600 dark:text-primary-400",
  },
  traveling: {
    iconType: "material",
    iconValue: "flight_takeoff",
    iconClass: "text-xl leading-none text-primary-600 dark:text-primary-400",
  },
  music: {
    iconType: "material",
    iconValue: "music_note",
    iconClass: "text-xl leading-none text-primary-600 dark:text-primary-400",
  },
};

const DEFAULT_SKILL_ICON: Omit<AboutResumeItem, "label"> = {
  iconType: "material",
  iconValue: "terminal",
  iconClass: "text-xl leading-none text-primary-600 dark:text-primary-400",
};

const DEFAULT_INTEREST_ICON: Omit<AboutResumeItem, "label"> = {
  iconType: "material",
  iconValue: "interests",
  iconClass: "text-xl leading-none text-primary-600 dark:text-primary-400",
};

function parseStringList(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value)) {
    return fallback;
  }

  const cleaned = value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean);

  if (cleaned.length === 0) {
    return fallback;
  }

  return cleaned;
}

function mapResumeItems(
  labels: string[],
  iconMap: Record<string, Omit<AboutResumeItem, "label">>,
  fallbackIcon: Omit<AboutResumeItem, "label">
): AboutResumeItem[] {
  return labels.map((label) => {
    const icon = iconMap[label.toLowerCase()] ?? fallbackIcon;
    return { label, ...icon };
  });
}

export function parseAboutResume(aboutData?: AboutData | null): ParsedAboutResume {
  let paragraphs = DEFAULT_PARAGRAPHS;
  if (aboutData?.body) {
    const parsed = aboutData.body
      .split("\n\n")
      .map((para) => para.trim())
      .filter(Boolean);

    if (parsed.length > 0) {
      paragraphs = parsed;
    }
  }

  const metadata = aboutData?.metadata;
  const skillLabels = parseStringList(metadata?.topSkills, DEFAULT_TOP_SKILLS);
  const interestLabels = parseStringList(metadata?.interests, DEFAULT_INTERESTS);

  return {
    paragraphs,
    topSkills: mapResumeItems(skillLabels, SKILL_ICON_MAP, DEFAULT_SKILL_ICON),
    interests: mapResumeItems(interestLabels, INTEREST_ICON_MAP, DEFAULT_INTEREST_ICON),
  };
}
