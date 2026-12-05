import { personal } from "@/data/personal";

export function Footer() {
  return (
    <footer
      className="py-12 px-6 sm:px-8 lg:px-12 max-w-6xl mx-auto w-full bg-[--color-surface] text-[--color-muted]"
    >
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <div className="flex items-center gap-2">
          <span className="text-[--color-ink] font-medium">{personal.name}</span>
          <span>·</span>
          <span>Undergraduate Engineer ({personal.college})</span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[--color-ink] transition-colors duration-150"
          >
            GitHub
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[--color-ink] transition-colors duration-150"
          >
            LinkedIn
          </a>
          <a
            href="#top"
            className="hover:text-[--color-accent] transition-colors duration-150"
          >
            Back to Top
          </a>
        </div>
      </div>
      <div className="mt-4 text-sm">
        Photographs via Wikimedia Commons (CC0 and CC BY). Designed with quiet precision.
      </div>
    </footer>
  );
}