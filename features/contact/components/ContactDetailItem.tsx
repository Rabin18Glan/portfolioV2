import type { ReactNode } from "react";

interface ContactDetailItemProps {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}

export default function ContactDetailItem({
  icon,
  label,
  value,
  href,
  external = false,
}: ContactDetailItemProps) {
  const valueContent = (
    <span className="text-base font-medium text-gray-900 transition-colors group-hover:text-primary-600 dark:text-gray-100 dark:group-hover:text-primary-400">
      {value}
    </span>
  );

  let detailValue: ReactNode = valueContent;
  if (href && external) {
    detailValue = (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-base font-medium text-gray-900 transition-colors hover:text-primary-600 dark:text-gray-100 dark:hover:text-primary-400"
      >
        {value}
      </a>
    );
  } else if (href) {
    detailValue = (
      <a
        href={href}
        className="text-base font-medium text-gray-900 transition-colors hover:text-primary-600 dark:text-gray-100 dark:hover:text-primary-400"
      >
        {value}
      </a>
    );
  }

  return (
    <div className="group flex items-start gap-4">
      <span
        aria-hidden="true"
        className="mt-0.5 flex-shrink-0 text-primary-600 dark:text-primary-400"
      >
        {icon}
      </span>
      <div className="flex flex-col">
        <span className="text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
          {label}
        </span>
        {detailValue}
      </div>
    </div>
  );
}
