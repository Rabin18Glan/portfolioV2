import type { ReactNode } from "react";

interface AboutResumeSectionProps {
  title: string;
  children: ReactNode;
}

export default function AboutResumeSection({ title, children }: AboutResumeSectionProps) {
  return (
    <section>
      <h3 className="mb-3 border-b border-gray-200 pb-1.5 text-base font-bold text-primary-600 dark:border-dark-border dark:text-primary-400">
        {title}
      </h3>
      {children}
    </section>
  );
}
