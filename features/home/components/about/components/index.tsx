import AboutButtons from "./AboutButtons";
import AboutMe from "./AboutMe";
import { PageWrapper } from "@/layouts/wrappers";
import type { AboutData } from "@/lib/data/cached-queries";

interface AboutProps {
  aboutData?: AboutData | null;
}

function About({ aboutData }: AboutProps) {
  return (
    <PageWrapper
      id="about"
      title={aboutData?.title || "About Me"}
      paddingClassName="pt-10 pb-20 md:pt-12 md:pb-24"
    >
      <AboutMe aboutData={aboutData} actions={<AboutButtons />} />
    </PageWrapper>
  );
}

export default About;
