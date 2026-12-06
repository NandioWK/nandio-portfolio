import type { AuroraAccent } from "@/data/portfolio";

export const AURORA_HEX: Record<AuroraAccent, string> = {
  green: "#3DFFA2",
  teal: "#2EF2E0",
  violet: "#9B7BFF",
  pink: "#FF4FD8",
};

export const AURORA_COMPLEMENT_HEX: Record<AuroraAccent, string> = {
  green: "#FF4FD8",
  teal: "#9B7BFF",
  violet: "#3DFFA2",
  pink: "#2EF2E0",
};

export const CHIP_ROTATIONS = [-2, 1.5, -1, 1.25] as const;
