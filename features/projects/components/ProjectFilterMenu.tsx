"use client";

import type { RefObject } from "react";
import TuneIcon from "@mui/icons-material/Tune";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import type { CategoryOption } from "../utils/projectHelpers";

interface ProjectFilterMenuProps {
  totalCount: number;
  visibleCount: number;
  categories: CategoryOption[];
  technologies: string[];
  selectedCategory: string;
  selectedTech: string | null;
  activeFilterCount: number;
  isOpen: boolean;
  menuContainerRef: RefObject<HTMLDivElement | null>;
  onToggleOpen: () => void;
  onClose: () => void;
  onSelectCategory: (category: string) => void;
  onToggleTech: (tech: string) => void;
  onReset: () => void;
}

export default function ProjectFilterMenu({
  totalCount,
  visibleCount,
  categories,
  technologies,
  selectedCategory,
  selectedTech,
  activeFilterCount,
  isOpen,
  menuContainerRef,
  onToggleOpen,
  onClose,
  onSelectCategory,
  onToggleTech,
  onReset,
}: ProjectFilterMenuProps) {
  const hasActiveFilters = activeFilterCount > 0;

  let projectLabel = "projects";
  if (visibleCount === 1) {
    projectLabel = "project";
  }

  let summaryText = `${visibleCount} ${projectLabel}`;
  if (hasActiveFilters) {
    summaryText = `Showing ${visibleCount} of ${totalCount} projects`;
  }

  let filterButtonClass =
    "border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card text-gray-700 dark:text-gray-200 hover:border-primary-600/50 hover:text-primary-600 dark:hover:text-primary-400";
  if (isOpen || hasActiveFilters) {
    filterButtonClass =
      "border-primary-600 bg-primary-600 text-white hover:bg-primary-700";
  }

  return (
    <div className="flex w-full items-center justify-between gap-4 border-b border-gray-200/80 pb-5 dark:border-dark-border">
      {/* Left: concise count + active filter summary */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
        <span className="font-medium text-gray-700 dark:text-gray-300">
          {summaryText}
        </span>

        {selectedCategory !== "All" && (
          <button
            type="button"
            onClick={() => onSelectCategory("All")}
            className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-200 dark:bg-dark-card dark:text-gray-200 dark:hover:bg-dark-border cursor-pointer"
          >
            <span>{selectedCategory}</span>
            <CloseIcon aria-hidden="true" sx={{ fontSize: 13 }} />
          </button>
        )}

        {selectedTech && (
          <button
            type="button"
            onClick={() => onToggleTech(selectedTech)}
            className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-200 dark:bg-dark-card dark:text-gray-200 dark:hover:bg-dark-border cursor-pointer"
          >
            <span>{selectedTech}</span>
            <CloseIcon aria-hidden="true" sx={{ fontSize: 13 }} />
          </button>
        )}
      </div>

      {/* Right: Filter icon button & dropdown popover */}
      <div ref={menuContainerRef} className="relative flex-shrink-0">
        <button
          type="button"
          onClick={onToggleOpen}
          aria-label="Filter projects"
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          title="Filter projects"
          className={`relative inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 cursor-pointer ${filterButtonClass}`}
        >
          <TuneIcon aria-hidden="true" sx={{ fontSize: 20 }} />

          {hasActiveFilters && (
            <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-gray-900 px-1 text-[10px] font-bold text-white ring-2 ring-white dark:bg-white dark:text-dark-bg dark:ring-dark-bg">
              {activeFilterCount}
            </span>
          )}
        </button>

        {isOpen && (
          <div
            role="dialog"
            aria-label="Project filters"
            className="absolute right-0 z-30 mt-2.5 w-72 sm:w-80 rounded-2xl border border-gray-200/90 bg-white p-5 shadow-xl dark:border-dark-border dark:bg-dark-card"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                Filter Projects
              </span>

              <div className="flex items-center gap-3">
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={onReset}
                    className="text-xs font-medium text-primary-600 transition-colors hover:underline dark:text-primary-400 cursor-pointer"
                  >
                    Reset
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close filters"
                  className="text-gray-400 transition-colors hover:text-gray-700 dark:hover:text-gray-200 cursor-pointer"
                >
                  <CloseIcon aria-hidden="true" sx={{ fontSize: 18 }} />
                </button>
              </div>
            </div>

            {/* Category filter */}
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                Category
              </p>
              <div className="flex flex-col gap-1">
                {categories.map((category) => {
                  const isActive = selectedCategory === category.label;
                  let rowClass =
                    "text-gray-700 hover:bg-gray-100/80 dark:text-gray-300 dark:hover:bg-dark-bg/60";
                  if (isActive) {
                    rowClass =
                      "bg-primary-600/10 text-primary-600 font-semibold dark:bg-primary-500/15 dark:text-primary-400";
                  }

                  return (
                    <button
                      key={category.label}
                      type="button"
                      onClick={() => onSelectCategory(category.label)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors cursor-pointer ${rowClass}`}
                    >
                      <span className="flex items-center gap-2">
                        {isActive && (
                          <CheckIcon aria-hidden="true" sx={{ fontSize: 16 }} />
                        )}
                        <span>{category.label}</span>
                      </span>
                      <span className="text-xs text-gray-400 dark:text-gray-500 tabular-nums">
                        {category.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Technology filter */}
            {technologies.length > 0 && (
              <div className="mt-5 space-y-2 border-t border-gray-100 pt-4 dark:border-dark-border">
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                  Technology
                </p>
                <div className="flex max-h-40 flex-wrap gap-1.5 overflow-y-auto pr-1">
                  {technologies.map((tech) => {
                    const isSelected = selectedTech === tech;
                    let chipClass =
                      "border-gray-200/80 bg-gray-50 text-gray-700 hover:border-gray-300 hover:bg-gray-100 dark:border-dark-border dark:bg-dark-bg/60 dark:text-gray-300 dark:hover:border-gray-500";
                    if (isSelected) {
                      chipClass =
                        "border-primary-600 bg-primary-600 text-white";
                    }

                    return (
                      <button
                        key={tech}
                        type="button"
                        onClick={() => onToggleTech(tech)}
                        className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${chipClass}`}
                      >
                        {tech}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
