"use client";

import useScrollToContext from "../../context/useScrollToContext";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import GitHubIcon from "@mui/icons-material/GitHub";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  GITHUB_URL,
  WHATSAPP_URL,
} from "@/lib/constants/contact";

const FOOTER_SOCIAL_LINKS = [
  {
    label: "Email",
    href: `mailto:${CONTACT_EMAIL}`,
    external: false,
    Icon: EmailIcon,
  },
  {
    label: "Phone",
    href: `tel:${CONTACT_PHONE}`,
    external: false,
    Icon: PhoneIcon,
  },
  {
    label: "WhatsApp",
    href: WHATSAPP_URL,
    external: true,
    Icon: WhatsAppIcon,
  },
  {
    label: "GitHub",
    href: GITHUB_URL,
    external: true,
    Icon: GitHubIcon,
  },
];

export default function Footer() {
  const pathname = usePathname();
  const { handleScrollTo } = useScrollToContext();

  if (pathname === "/resume") {
    return null;
  }

  return (
    <footer className="border-t border-gray-100 dark:border-dark-border bg-white dark:bg-dark-bg w-full pt-20 pb-10 transition-colors duration-500">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
        {/* Upper Section: CTA & About */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          <div className="lg:col-span-5 space-y-6">
            <div className="cursor-pointer inline-block" onClick={handleScrollTo("home")}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/RG.png"
                alt="Rabin Glan Logo - Full Stack Developer"
                className="h-20 w-auto"
              />
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed max-w-md font-medium">
              Crafting high-performance digital experiences with a focus on clean architecture,
              scalability, and user-centric design. Let&apos;s build the future together.
            </p>
            <div className="flex items-center gap-5 pt-2">
              {FOOTER_SOCIAL_LINKS.map(({ label, href, external, Icon }) => {
                let target: string | undefined;
                let rel: string | undefined;
                if (external) {
                  target = "_blank";
                  rel = "noopener noreferrer";
                }

                return (
                  <motion.a
                    key={label}
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.92 }}
                    href={href}
                    target={target}
                    rel={rel}
                    aria-label={label}
                    className="inline-flex size-6 items-center justify-center text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors duration-200"
                  >
                    <Icon aria-hidden="true" sx={{ fontSize: 20 }} />
                  </motion.a>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center items-start lg:items-end">
            <div className="bg-gray-50 dark:bg-dark-card border border-gray-100 dark:border-dark-border p-8 rounded-3xl max-w-lg w-full">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Have a project in mind?</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm">
                I am currently available for new opportunities, freelance work, and technical advisory.
              </p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleScrollTo("contact")}
                className="w-full py-4 bg-primary-600 text-white rounded-2xl font-bold shadow-lg shadow-primary-500/20 hover:bg-primary-700 transition-all text-sm tracking-wide uppercase cursor-pointer"
              >
                Contact Me
              </motion.button>
            </div>
          </div>
        </div>

        {/* Lower Section: Copyright */}
        <div className="pt-8 border-t border-gray-100 dark:border-dark-border flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
          <p>&copy; {new Date().getFullYear()} Rabin Glan. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="/privacy" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
