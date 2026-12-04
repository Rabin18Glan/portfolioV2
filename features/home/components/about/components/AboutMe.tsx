import type { ReactNode } from "react";
import { AnimationWrapper } from "@/layouts/wrappers";
import type { AboutData } from "@/lib/data/cached-queries";
import { parseAboutResume } from "../utils/aboutParser";
import AboutResumeSection from "./AboutResumeSection";
import AboutTagList from "./AboutTagList";

interface AboutMeProps {
  aboutData?: AboutData | null;
  actions?: ReactNode;
}

export default function AboutMe({ aboutData, actions }: AboutMeProps) {
  const { paragraphs, topSkills, interests } = parseAboutResume(aboutData);

  return (
    <AnimationWrapper
      animationClass="ease-in-out opacity-100"
      className="w-full text-left"
    >
      <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-10 lg:col-span-5">
          <AboutResumeSection title="Top Skills">
            <AboutTagList items={topSkills} />
          </AboutResumeSection>

          <AboutResumeSection title="Interests">
            <AboutTagList items={interests} />
          </AboutResumeSection>
        </div>

        <div className="flex flex-col justify-between gap-8 lg:col-span-7">
          <div className="space-y-4 text-base leading-relaxed text-gray-800 dark:text-gray-200">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {actions && <div className="pt-2">{actions}</div>}
        </div>
      </div>
    </AnimationWrapper>
  );
}
