import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function getResearchStatusText(
  status: "draft" | "submitted" | "under-review" | "accepted" | "published"
): string {
  switch (status) {
    case "draft":
      return "In preparation";
    case "submitted":
      return "Submitted";
    case "under-review":
      return "Under peer review";
    case "accepted":
      return "Accepted";
    case "published":
      return "Published";
  }
}
