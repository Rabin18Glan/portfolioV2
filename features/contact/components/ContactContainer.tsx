import type { ReactNode } from "react";

interface ContactContainerProps {
  children: ReactNode;
}

function ContactContainer({ children }: ContactContainerProps) {
  return (
    <div className="grid w-full grid-cols-1 items-start gap-12 text-gray-900 lg:grid-cols-12 lg:gap-16 dark:text-white">
      {children}
    </div>
  );
}

export default ContactContainer;
