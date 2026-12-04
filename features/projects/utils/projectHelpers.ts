import type { ProjectProps } from "../data/projectListData";

const CATEGORY_PRIORITY: Record<string, number> = {
  Professional: 0,
  Client: 1,
  "": 2,
  Other: 2,
  Personal: 3,
};

const TECH_DISPLAY_NAMES: Record<string, string> = {
  react: "React",
  reactjs: "React",
  nextjs: "Next.js",
  "next.js": "Next.js",
  laravel: "Laravel",
  mysql: "MySQL",
  postgresql: "PostgreSQL",
  postgres: "PostgreSQL",
  tailwind: "Tailwind CSS",
  tailwindcss: "Tailwind CSS",
  php: "PHP",
  css: "CSS",
  html: "HTML",
  javascript: "JavaScript",
  typescript: "TypeScript",
  python: "Python",
  django: "Django",
  docker: "Docker",
  wordpress: "WordPress",
  elementor: "Elementor",
  nodejs: "Node.js",
  "node.js": "Node.js",
  flutter: "Flutter",
  seo: "SEO",
};

export interface CategoryOption {
  label: string;
  count: number;
}

export function resolveProjectImage(value: string): string {
  if (/^https?:\/\//.test(value) || value.startsWith("/")) {
    return value;
  }
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/rabin/${value}`;
}

export function normalizeTechName(raw: string): string {
  const trimmed = raw.trim();
  const mapped = TECH_DISPLAY_NAMES[trimmed.toLowerCase()];
  if (mapped) {
    return mapped;
  }
  return trimmed;
}

export function getProjectCategory(project: ProjectProps): string {
  return project.projectType?.trim() || "Other";
}

export function sortProjectsByPriority(projects: ProjectProps[]): ProjectProps[] {
  return [...projects].sort((a, b) => {
    const priorityA = CATEGORY_PRIORITY[a.projectType || ""] ?? 2;
    const priorityB = CATEGORY_PRIORITY[b.projectType || ""] ?? 2;
    return priorityA - priorityB;
  });
}

export function extractProjectCategories(
  projects: ProjectProps[]
): CategoryOption[] {
  const counts = new Map<string, number>();

  for (const project of projects) {
    const category = getProjectCategory(project);
    counts.set(category, (counts.get(category) ?? 0) + 1);
  }

  const orderedKnown = ["Professional", "Client", "Personal"].filter((cat) =>
    counts.has(cat)
  );
  const extras = Array.from(counts.keys()).filter(
    (cat) => !orderedKnown.includes(cat)
  );

  return [
    { label: "All", count: projects.length },
    ...[...orderedKnown, ...extras].map((label) => ({
      label,
      count: counts.get(label) ?? 0,
    })),
  ];
}

export function extractTechnologies(projects: ProjectProps[]): string[] {
  const counts = new Map<string, number>();

  for (const project of projects) {
    const seenInProject = new Set<string>();
    for (const rawTech of project.technologiesUsed || []) {
      const tech = normalizeTechName(rawTech);
      if (!tech || seenInProject.has(tech)) {
        continue;
      }
      seenInProject.add(tech);
      counts.set(tech, (counts.get(tech) ?? 0) + 1);
    }
  }

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([tech]) => tech);
}

export function getValidProjectLinks(
  links: ProjectProps["urlBtnLinks"]
): ProjectProps["urlBtnLinks"] {
  return (links || []).filter((item) => Boolean(item.link?.trim()));
}

export function isCodeRepositoryLink(name: string, link: string): boolean {
  const combined = `${name} ${link}`.toLowerCase();
  return (
    combined.includes("github") ||
    combined.includes("gitlab") ||
    combined.includes("code") ||
    combined.includes("repo")
  );
}

export function formatProjectIndex(index: number): string {
  return String(index + 1).padStart(2, "0");
}
