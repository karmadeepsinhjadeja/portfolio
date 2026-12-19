import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Seconds the preloader stays up; entrance animations wait for it. */
export const INTRO_DELAY = 2.1;

export const EASE = [0.16, 1, 0.3, 1] as const;
