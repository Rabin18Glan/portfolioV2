"use client";

import type { ProjectProps } from "../data/projectListData";
import { useProjectFilters } from "../hooks/useProjectFilters";
import ProjectFilterMenu from "./ProjectFilterMenu";
import ProjectSection from "./ProjectSection";
import ProjectEmptyState from "./ProjectEmptyState";

interface ProjectListProps {
  initialProjects: ProjectProps[];
}

export default function ProjectList({ initialProjects }: ProjectListProps) {
  const {
    categories,
    technologies,
    selectedCategory,
    selectedTech,
    filteredProjects,
    activeFilterCount,
    isFilterOpen,
    menuContainerRef,
    toggleFilter,
    closeFilter,
    selectCategory,
    toggleTech,
    resetFilters,
  } = useProjectFilters(initialProjects);

  const hasResults = filteredProjects.length > 0;

  return (
    <div className="flex w-full flex-col">
      <ProjectFilterMenu
        totalCount={initialProjects.length}
        visibleCount={filteredProjects.length}
        categories={categories}
        technologies={technologies}
        selectedCategory={selectedCategory}
        selectedTech={selectedTech}
        activeFilterCount={activeFilterCount}
        isOpen={isFilterOpen}
        menuContainerRef={menuContainerRef}
        onToggleOpen={toggleFilter}
        onClose={closeFilter}
        onSelectCategory={selectCategory}
        onToggleTech={toggleTech}
        onReset={resetFilters}
      />

      {!hasResults && <ProjectEmptyState onReset={resetFilters} />}

      {hasResults && (
        <div className="divide-y divide-gray-200/80 dark:divide-dark-border">
          {filteredProjects.map((project, index) => (
            <ProjectSection
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      )}
    </div>
  );
}
