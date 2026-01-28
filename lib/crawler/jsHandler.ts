import * as cheerio from "cheerio";

export type JsSource = {
  src: string;
  defer: boolean;
  module: boolean;
};

export function collectJs(html: string) {
  const $ = cheerio.load(html);
  const scripts: JsSource[] = [];

  $("script[src]").each((_, el) => {
    const src = $(el).attr("src");
    if (!src) return;

    // Skip async scripts
    if ($(el).attr("async") !== undefined) return;

    scripts.push({
      src,
      defer: $(el).attr("defer") !== undefined,
      module: $(el).attr("type") === "module",
    });
  });

  return scripts;
}
