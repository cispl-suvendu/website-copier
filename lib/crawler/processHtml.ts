import * as cheerio from "cheerio";
import prettier from "prettier";

/**
 * Cleans & formats HTML
 */
export async function processHtml(rawHtml: string) {
  const $ = cheerio.load(rawHtml);

  // ❌ Remove scripts injected by analytics / trackers (optional)
  $("script[src*='google-analytics']").remove();

  // ❌ Remove inline event handlers (basic cleanup)
  $("[onclick],[onmouseover],[onload]").each((_, el) => {
    Object.keys(el.attribs).forEach(attr => {
      if (attr.startsWith("on")) {
        $(el).removeAttr(attr);
      }
    });
  });

  const cleanedHtml = $.html();

  // Beautify HTML
  const formatted = await prettier.format(cleanedHtml, {
    parser: "html",
  });

  return formatted;
}
