import type { AboutResumeItem } from "../utils/aboutParser";

interface AboutItemIconProps {
  item: AboutResumeItem;
}

function AboutItemIcon({ item }: AboutItemIconProps) {
  if (item.iconType === "devicon") {
    return <i aria-hidden="true" className={`${item.iconValue} ${item.iconClass}`} />;
  }

  return (
    <span aria-hidden="true" className={`material-icons ${item.iconClass}`}>
      {item.iconValue}
    </span>
  );
}

interface AboutTagListProps {
  items: AboutResumeItem[];
}

export default function AboutTagList({ items }: AboutTagListProps) {
  return (
    <ul className="flex flex-wrap items-center gap-x-7 gap-y-3">
      {items.map((item) => (
        <li
          key={item.label}
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-800 sm:text-base dark:text-gray-100"
        >
          <AboutItemIcon item={item} />
          <span>{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
