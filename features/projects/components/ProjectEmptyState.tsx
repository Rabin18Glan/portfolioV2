interface ProjectEmptyStateProps {
  onReset: () => void;
}

export default function ProjectEmptyState({ onReset }: ProjectEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <p className="text-lg font-semibold text-gray-900 dark:text-white">
        No projects match the selected filters
      </p>
      <p className="mt-2 max-w-md text-sm text-gray-500 dark:text-gray-400">
        Try clearing or adjusting your category or technology filter to see more
        work.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700 cursor-pointer"
      >
        Reset filters
      </button>
    </div>
  );
}
