// Small shared helpers for page markup.

import type { CSSProperties } from "react";

export const cx = (...c: (string | false | null | undefined)[]) =>
    c.filter(Boolean).join(" ");

/** Typed escape hatch for passing CSS custom properties (e.g. --i) via `style`. */
export const vars = (v: Record<string, string | number>) => v as CSSProperties;
