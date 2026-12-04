function SectionTitleSkeleton({ widthClass }: { widthClass: string }) {
  return (
    <div className="inline-flex flex-col items-start gap-2">
      <div
        className={`h-12 ${widthClass} rounded-lg bg-gray-200 dark:bg-gray-700/60`}
      />
      <div className="flex items-center gap-1.5">
        <div className="h-2 w-9 rounded-full bg-primary-600/40" />
        <div className="h-2 w-7 rounded-full border-2 border-primary-600/40 bg-transparent" />
      </div>
    </div>
  );
}

function HeroSkeleton() {
  return (
    <section className="relative w-full overflow-hidden bg-white pt-28 pb-10 transition-colors duration-500 md:pt-36 md:pb-12 lg:pt-40 lg:pb-14 dark:bg-dark-bg">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center gap-12 px-6 md:flex-row-reverse md:justify-between md:px-12 lg:gap-16 lg:px-16 animate-pulse">
        {/* Frameless rectangular portrait placeholder matching ProfileImage */}
        <div className="relative flex-shrink-0">
          <div className="h-80 w-64 rounded-2xl bg-gradient-to-b from-gray-200/90 via-gray-200/70 to-transparent sm:h-[360px] sm:w-72 md:h-[400px] md:w-80 lg:h-[450px] lg:w-[360px] dark:from-gray-700/50 dark:via-gray-700/35 dark:to-transparent" />
        </div>

        {/* Profile info placeholder matching ProfileInfo */}
        <div className="z-10 flex w-full min-w-0 flex-1 flex-col items-center text-center md:items-start md:text-left">
          <div className="mb-2 h-6 w-32 rounded-md bg-primary-200/60 dark:bg-primary-900/40" />
          <div className="mb-4 h-12 w-64 rounded-lg bg-gray-200 md:h-14 md:w-80 dark:bg-gray-700/60" />

          <div className="mb-6 flex items-center gap-3">
            <div className="h-1 w-8 rounded-full bg-primary-600/50" />
            <div className="h-7 w-48 rounded-md bg-gray-200 dark:bg-gray-700/60" />
          </div>

          <div className="mb-8 w-full max-w-2xl space-y-2.5">
            <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-700/40" />
            <div className="mx-auto h-4 w-11/12 rounded bg-gray-200 md:mx-0 dark:bg-gray-700/40" />
            <div className="mx-auto h-4 w-4/5 rounded bg-gray-200 md:mx-0 dark:bg-gray-700/40" />
          </div>

          <div className="flex justify-center gap-5 md:justify-start">
            <div className="h-10 w-28 rounded-lg bg-primary-600/30" />
            <div className="h-10 w-28 rounded-lg border-2 border-primary-600/30" />
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutResumeGroupSkeleton({ itemCount }: { itemCount: number }) {
  const placeholders = Array.from({ length: itemCount }, (_, idx) => idx);

  return (
    <div className="space-y-4">
      <div className="h-5 w-24 rounded bg-gray-200 dark:bg-gray-700/60" />
      <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
        {placeholders.map((idx) => (
          <div key={idx} className="inline-flex items-center gap-2">
            <div className="h-5 w-5 rounded bg-gray-200 dark:bg-gray-700/50" />
            <div className="h-4 w-20 rounded bg-gray-200 dark:bg-gray-700/50" />
          </div>
        ))}
      </div>
    </div>
  );
}

function AboutSkeleton() {
  return (
    <section className="relative w-full overflow-hidden bg-white pt-10 pb-20 transition-colors duration-500 md:pt-12 md:pb-24 dark:bg-dark-bg">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-16 px-6 md:px-12 lg:px-16 animate-pulse">
        <SectionTitleSkeleton widthClass="w-48" />

        {/* Two-column resume layout matching AboutMe */}
        <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-10 lg:col-span-5">
            <AboutResumeGroupSkeleton itemCount={3} />
            <AboutResumeGroupSkeleton itemCount={3} />
          </div>

          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <div className="space-y-4">
              <div className="space-y-2.5">
                <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-700/40" />
                <div className="h-4 w-11/12 rounded bg-gray-200 dark:bg-gray-700/40" />
                <div className="h-4 w-5/6 rounded bg-gray-200 dark:bg-gray-700/40" />
              </div>
              <div className="space-y-2.5 pt-1">
                <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-700/40" />
                <div className="h-4 w-4/5 rounded bg-gray-200 dark:bg-gray-700/40" />
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <div className="h-10 w-32 rounded-lg bg-primary-600/30" />
              <div className="h-10 w-32 rounded-lg border-2 border-primary-600/30" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const TIMELINE_SKELETON_BEATS = [
  { id: 1, peakYPercent: 52 },
  { id: 2, peakYPercent: 42 },
  { id: 3, peakYPercent: 56 },
];

function TimelineSkeleton() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-24 transition-colors duration-500 md:py-32 dark:bg-dark-bg">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-16 px-6 md:px-12 lg:px-16 animate-pulse">
        <SectionTitleSkeleton widthClass="w-44" />

        {/* Horizontal ECG heartbeat track matching HeartbeatTimeline */}
        <div className="mx-auto w-full min-w-0 max-w-7xl px-4">
          <div className="relative flex w-full items-center gap-3">
            {/* Left nav control */}
            <div className="hidden h-11 w-11 flex-shrink-0 rounded-full border border-gray-200 bg-gray-100 sm:block dark:border-dark-border dark:bg-dark-card/60" />

            {/* 480px ECG stage with 3 beat columns */}
            <div className="relative grid h-[480px] flex-1 grid-cols-1 overflow-hidden py-3 sm:grid-cols-2 lg:grid-cols-3">
              {/* Baseline + heartbeat peaks SVG */}
              <svg
                aria-hidden="true"
                viewBox="0 0 900 480"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full text-gray-200 dark:text-dark-border"
              >
                <path
                  d="M0 360 L110 360 L128 345 L140 375 L155 250 L170 390 L186 360 L410 360 L428 345 L440 375 L455 202 L470 390 L486 360 L710 360 L728 345 L740 375 L755 268 L770 390 L786 360 L900 360"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {TIMELINE_SKELETON_BEATS.map((beat, index) => {
                let visibilityClass = "relative h-full";
                if (index === 1) {
                  visibilityClass = "relative hidden h-full sm:block";
                } else if (index === 2) {
                  visibilityClass = "relative hidden h-full lg:block";
                }

                return (
                  <div key={beat.id} className={visibilityClass}>
                    {/* Card anchored above the heartbeat peak */}
                    <div
                      className="absolute inset-x-3 -translate-y-full"
                      style={{ top: `calc(${beat.peakYPercent}% - 14px)` }}
                    >
                      <div className="space-y-2.5 rounded-2xl border border-gray-200/80 bg-white p-4 shadow-sm dark:border-dark-border dark:bg-dark-card/80">
                        <div className="h-3 w-20 rounded bg-primary-600/30" />
                        <div className="h-5 w-4/5 rounded bg-gray-200 dark:bg-gray-700/60" />
                        <div className="h-3.5 w-3/5 rounded bg-gray-200 dark:bg-gray-700/40" />
                      </div>
                    </div>

                    {/* Peak dot */}
                    <div
                      className="absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gray-300 dark:bg-gray-600"
                      style={{ top: `${beat.peakYPercent}%` }}
                    />
                  </div>
                );
              })}
            </div>

            {/* Right nav control */}
            <div className="hidden h-11 w-11 flex-shrink-0 rounded-full border border-gray-200 bg-gray-100 sm:block dark:border-dark-border dark:bg-dark-card/60" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomeLoading() {
  return (
    <main className="flex-grow">
      <HeroSkeleton />
      <AboutSkeleton />
      <TimelineSkeleton />
    </main>
  );
}
