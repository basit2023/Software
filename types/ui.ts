import type { ReactNode } from "react";

export type WithChildren = Readonly<{
  children: ReactNode;
}>;

export type VisualTone = "default" | "muted" | "dark";
