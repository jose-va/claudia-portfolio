import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Clases de degradado de reserva (.g1 … .g6) definidas en globals.css */
export function gradientFor(index: number) {
  return `g${(index % 6) + 1}`;
}
