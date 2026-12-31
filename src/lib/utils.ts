import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Joins class names; later Tailwind classes override earlier ones. */
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

/** Whether `text` contains `query`, ignoring case and outer spaces. */
export const includesText = (text: string, query: string): boolean =>
  text.toLowerCase().includes(query.trim().toLowerCase());
