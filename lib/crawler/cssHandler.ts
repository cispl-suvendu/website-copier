import * as cheerio from "cheerio";

export type CssSource =
  | { type: "external"; href: string }
  | { type: "inline"; content: string };

export function collectCss(html: string) {
  const $ = cheerio.load(html);
  const sources: CssSource[] = [];

  $("link[rel='stylesheet']").each((_, el) => {
    const href = $(el).attr("href");
    if (href) {
      sources.push({ type: "external", href });
    }
  });

  $("style").each((_, el) => {
    const css = $(el).html();
    if (css) {
      sources.push({ type: "inline", content: css });
    }
  });

  return sources;
}
