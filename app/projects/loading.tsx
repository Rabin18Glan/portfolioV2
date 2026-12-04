export default function ProjectsLoading() {
  const sectionsPlaceholder = [0, 1, 2];

  return (
    <div className="flex w-full flex-col animate-pulse">
      {/* Top toolbar placeholder */}
      <div className="flex w-full items-center justify-between border-b border-gray-200/80 pb-5 dark:border-dark-border">
        <div className="h-5 w-28 rounded bg-gray-200 dark:bg-gray-700/50" />
        <div className="h-10 w-10 rounded-xl bg-gray-200 dark:bg-gray-700/50" />
      </div>

      {/* Alternating project section placeholders */}
      <div className="divide-y divide-gray-200/80 dark:divide-dark-border">
        {sectionsPlaceholder.map((index) => {
          const isImageRight = index % 2 === 1;
          let sectionPaddingClass = "py-14 md:py-20";
          if (index === 0) {
            sectionPaddingClass = "pt-8 pb-14 md:pt-12 md:pb-20";
          }

          let mediaOrderClass = "lg:order-1";
          let detailsOrderClass = "lg:order-2";
          if (isImageRight) {
            mediaOrderClass = "lg:order-2";
            detailsOrderClass = "lg:order-1";
          }

          return (
            <div
              key={index}
              className={`grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14 ${sectionPaddingClass}`}
            >
              <div className={`lg:col-span-6 ${mediaOrderClass}`}>
                <div className="aspect-[16/10] w-full rounded-2xl bg-gray-200 dark:bg-gray-700/50" />
              </div>

              <div
                className={`flex flex-col gap-5 lg:col-span-6 ${detailsOrderClass}`}
              >
                <div className="h-3.5 w-44 rounded bg-gray-200 dark:bg-gray-700/50" />
                <div className="h-8 w-3/4 rounded-md bg-gray-200 dark:bg-gray-700/60" />
                <div className="space-y-2">
                  <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-700/40" />
                  <div className="h-4 w-5/6 rounded bg-gray-200 dark:bg-gray-700/40" />
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <div className="h-6 w-16 rounded-lg bg-gray-200 dark:bg-gray-700/40" />
                  <div className="h-6 w-20 rounded-lg bg-gray-200 dark:bg-gray-700/40" />
                  <div className="h-6 w-14 rounded-lg bg-gray-200 dark:bg-gray-700/40" />
                </div>
                <div className="h-10 w-32 rounded-xl bg-gray-200 dark:bg-gray-700/50" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
