import * as cheerio from "cheerio";

export function rewriteImageRefs(
  html: string,
  replacements: Map<string, string>
) {
  const $ = cheerio.load(html);

  $("img[src]").each((_, el) => {
    const src = $(el).attr("src");
    if (src && replacements.has(src)) {
      $(el).attr("src", replacements.get(src)!);
    }
  });

  $("source[srcset]").each((_, el) => {
    const srcset = $(el).attr("srcset");
    if (srcset && replacements.has(srcset)) {
      $(el).attr("srcset", replacements.get(srcset)!);
    }
  });

  return $.html();
}
