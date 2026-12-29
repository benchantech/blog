"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Shows one of two server-rendered pieces of chrome, by page.
 *
 * It exists for approval state: a stamp on the client pages must not read as a
 * stamp on the whole site, and the root layout cannot see which page it wraps.
 * The routes stay where they are, since nothing here may be moved or renamed.
 */
export function ByRoute({
  paths,
  match,
  otherwise
}: {
  paths: readonly string[];
  match: ReactNode;
  otherwise: ReactNode;
}) {
  return paths.includes(usePathname()) ? match : otherwise;
}
