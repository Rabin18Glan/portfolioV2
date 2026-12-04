"use client";

import { useState, useMemo, useRef, useEffect, useCallback } from "react";
import type { ProjectProps } from "../data/projectListData";
import {
  extractProjectCategories,
  extractTechnologies,
  getProjectCategory,
  normalizeTechName,
  sortProjectsByPriority,
} from "../utils/projectHelpers";

export function useProjectFilters(initialProjects: ProjectProps[]) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const menuContainerRef = useRef<HTMLDivElement | null>(null);

  const categories = useMemo(
    () => extractProjectCategories(initialProjects),
    [initialProjects]
  );

  const technologies = useMemo(
    () => extractTechnologies(initialProjects),
    [initialProjects]
  );

  const filteredProjects = useMemo(() => {
    const sorted = sortProjectsByPriority(initialProjects);

    return sorted.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" ||
        getProjectCategory(project) === selectedCategory;

      if (!matchesCategory) {
        return false;
      }

      if (!selectedTech) {
        return true;
      }

      return (project.technologiesUsed || []).some(
        (raw) => normalizeTechName(raw) === selectedTech
      );
    });
  }, [initialProjects, selectedCategory, selectedTech]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (selectedCategory !== "All") {
      count += 1;
    }
    if (selectedTech) {
      count += 1;
    }
    return count;
  }, [selectedCategory, selectedTech]);

  const closeFilter = useCallback(() => {
    setIsFilterOpen(false);
  }, []);

  const toggleFilter = useCallback(() => {
    setIsFilterOpen((prev) => !prev);
  }, []);

  const selectCategory = useCallback((category: string) => {
    setSelectedCategory(category);
  }, []);

  const toggleTech = useCallback((tech: string) => {
    setSelectedTech((prev) => (prev === tech ? null : tech));
  }, []);

  const resetFilters = useCallback(() => {
    setSelectedCategory("All");
    setSelectedTech(null);
  }, []);

  useEffect(() => {
    if (!isFilterOpen) {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node | null;
      if (
        menuContainerRef.current &&
        target &&
        !menuContainerRef.current.contains(target)
      ) {
        setIsFilterOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsFilterOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFilterOpen]);

  return {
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
  };
}
