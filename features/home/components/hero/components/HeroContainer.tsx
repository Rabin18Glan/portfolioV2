import { ReactNode } from "react";
import { Section } from "@/layouts/wrappers";

function HeroContainer({ children }: { children: ReactNode }) {
  return (
    <Section
      id="hero"
      showGlow
      paddingClassName="pt-28 pb-10 md:pt-36 md:pb-12 lg:pt-40 lg:pb-14"
      containerClassName="flex flex-col md:flex-row-reverse justify-center md:justify-between items-center gap-12 lg:gap-16"
    >
      {children}
    </Section>
  );
}

export default HeroContainer;
