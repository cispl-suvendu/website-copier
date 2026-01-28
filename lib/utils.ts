import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { URL } from "url";


export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export function urlToFileName(pageUrl: string, baseUrl: string) {
  const url = new URL(pageUrl);
  const base = new URL(baseUrl);

  if (url.pathname === "/" || url.pathname === "") {
    return "index.html";
  }

  const parts = url.pathname
    .replace(base.pathname, "")
    .split("/")
    .filter(Boolean);

  return `${parts.join("-")}.html`;
}


export function getDomainFolder(url: string) {
  const { hostname } = new URL(url);
  return hostname.replace(/^www\./, "");
}


