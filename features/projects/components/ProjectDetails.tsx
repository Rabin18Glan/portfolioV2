import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import CodeIcon from "@mui/icons-material/Code";
import CheckIcon from "@mui/icons-material/Check";
import type { ProjectProps } from "../data/projectListData";
import {
  formatProjectIndex,
  getValidProjectLinks,
  isCodeRepositoryLink,
  normalizeTechName,
} from "../utils/projectHelpers";

interface ProjectDetailsProps {
  project: ProjectProps;
  index: number;
}

export default function ProjectDetails({
  project,
  index,
}: ProjectDetailsProps) {
  const indexLabel = formatProjectIndex(index);
  const validLinks = getValidProjectLinks(project.urlBtnLinks);
  const highlights = (project.taskCompleted || []).filter((item) =>
    Boolean(item.trim())
  );
  const technologies = Array.from(
    new Set(
      (project.technologiesUsed || [])
        .map(normalizeTechName)
        .filter((item) => Boolean(item))
    )
  );

  return (
    <div className="flex flex-col gap-5 text-left">
      {/* Meta row: index, category, and project role/type */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold tracking-wider uppercase">
        <span className="text-gray-400 dark:text-gray-500 tabular-nums">
          {indexLabel}
        </span>

        {project.projectType && (
          <span className="text-primary-600 dark:text-primary-400">
            {project.projectType}
          </span>
        )}

        {project.type && (
          <span className="font-medium normal-case tracking-normal text-gray-500 dark:text-gray-400">
            / {project.type}
          </span>
        )}
      </div>

      {/* Project Title */}
      <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl dark:text-white">
        {project.name}
      </h2>

      {/* Description */}
      {project.description && (
        <p className="text-base leading-relaxed text-gray-600 dark:text-gray-300">
          {project.description}
        </p>
      )}

      {/* Key Highlights */}
      {highlights.length > 0 && (
        <div className="space-y-2 pt-1">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Highlights
          </h3>
          <ul className="space-y-1.5">
            {highlights.map((task, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-gray-700 dark:text-gray-300"
              >
                <CheckIcon
                  aria-hidden="true"
                  sx={{ fontSize: 16 }}
                  className="mt-1 flex-shrink-0 text-primary-600 dark:text-primary-400"
                />
                <span>{task}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Technologies */}
      {technologies.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-gray-200/80 bg-gray-100/80 px-2.5 py-1 text-xs font-medium text-gray-700 dark:border-dark-border dark:bg-dark-card dark:text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>
      )}

      {/* Action Links */}
      {validLinks.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {validLinks.map((btn, idx) => {
            const isCode = isCodeRepositoryLink(btn.name, btn.link);
            let buttonStyle =
              "border border-gray-300 bg-transparent text-gray-800 hover:border-primary-600 hover:text-primary-600 dark:border-dark-border dark:text-gray-200 dark:hover:border-primary-400 dark:hover:text-primary-400";
            if (idx === 0) {
              buttonStyle =
                "bg-primary-600 text-white hover:bg-primary-700 shadow-sm";
            }

            return (
              <a
                key={`${btn.name}-${idx}`}
                href={btn.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${buttonStyle}`}
              >
                <span>{btn.name}</span>
                {isCode && <CodeIcon aria-hidden="true" sx={{ fontSize: 17 }} />}
                {!isCode && (
                  <OpenInNewIcon aria-hidden="true" sx={{ fontSize: 16 }} />
                )}
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
