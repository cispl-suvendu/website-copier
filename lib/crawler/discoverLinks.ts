import * as cheerio from "cheerio";
import { URL } from "url";

export function discoverLinks(html: string, baseUrl: string) {
  const $ = cheerio.load(html);
  const links = new Set<string>();

  $("a[href]").each((_, el) => {
    const href = $(el).attr("href");
    if (!href) return;

    try {
      const full = new URL(href, baseUrl);
      if (full.origin === new URL(baseUrl).origin) {
        links.add(full.href);
      }
    } catch {}
  });

  return Array.from(links);
}
