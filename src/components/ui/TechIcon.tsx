import type { TechBrick } from "@/data/portfolio";
import {
  Code2,
  Database,
  Figma,
  GitBranch,
  LayoutTemplate,
  Layers,
  Palette,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";

interface TechIconProps {
  readonly iconKey: TechBrick["iconKey"];
  readonly className?: string;
}

export function TechIcon({ iconKey, className = "h-5 w-5" }: TechIconProps) {
  switch (iconKey) {
    case "html5":
      return <Code2 aria-hidden="true" className={className} />;
    case "css3":
      return <Palette aria-hidden="true" className={className} />;
    case "javascript":
      return <Terminal aria-hidden="true" className={className} />;
    case "php":
      return <Server aria-hidden="true" className={className} />;
    case "laravel":
      return <Layers aria-hidden="true" className={className} />;
    case "react":
      return <Sparkles aria-hidden="true" className={className} />;
    case "svelte":
      return <Workflow aria-hidden="true" className={className} />;
    case "jquery":
      return <Code2 aria-hidden="true" className={className} />;
    case "database":
      return <Database aria-hidden="true" className={className} />;
    case "git":
      return <GitBranch aria-hidden="true" className={className} />;
    case "github":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
        >
          <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
        </svg>
      );
    case "figma":
      return <Figma aria-hidden="true" className={className} />;
    case "uiux":
      return <LayoutTemplate aria-hidden="true" className={className} />;
    case "shield":
      return <ShieldCheck aria-hidden="true" className={className} />;
  }
}
