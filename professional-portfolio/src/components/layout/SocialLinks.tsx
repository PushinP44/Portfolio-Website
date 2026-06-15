import { portfolioData } from "@/data/portfolioData";
import { GithubIcon, LinkedInIcon } from "@/components/icons";

const ICON_CLASS = "h-5 w-5";

/**
 * Social icon links pulled directly from portfolioData.socials.
 * Opens in a new tab since these point off-site.
 */
export default function SocialLinks({ className = "" }: { className?: string }) {
  const { github, linkedin } = portfolioData.socials;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <a
        href={github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile"
        className="text-slate-400 transition-colors duration-200 hover:text-emerald-400"
      >
        <GithubIcon className={ICON_CLASS} />
      </a>
      <a
        href={linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn profile"
        className="text-slate-400 transition-colors duration-200 hover:text-emerald-400"
      >
        <LinkedInIcon className={ICON_CLASS} />
      </a>
    </div>
  );
}
