import type { ProjectProps } from "../data/projectListData";
import { getValidProjectLinks } from "../utils/projectHelpers";
import ProjectMedia from "./ProjectMedia";
import ProjectDetails from "./ProjectDetails";

interface ProjectSectionProps {
  project: ProjectProps;
  index: number;
}

export default function ProjectSection({
  project,
  index,
}: ProjectSectionProps) {
  const isImageRight = index % 2 === 1;
  const primaryLink = getValidProjectLinks(project.urlBtnLinks)[0]?.link;
  const primaryImage = project.images?.[0];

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
    <article
      className={`grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14 ${sectionPaddingClass}`}
    >
      <div className={`lg:col-span-6 ${mediaOrderClass}`}>
        <ProjectMedia
          name={project.name}
          type={project.type}
          imageUrl={primaryImage}
          primaryLink={primaryLink}
          priority={index < 2}
        />
      </div>

      <div className={`lg:col-span-6 ${detailsOrderClass}`}>
        <ProjectDetails project={project} index={index} />
      </div>
    </article>
  );
}
