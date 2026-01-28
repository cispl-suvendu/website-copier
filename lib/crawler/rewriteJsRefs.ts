import * as cheerio from "cheerio";

export function rewriteJsRefs(
  html: string,
  jsPath: string,
  options: { defer?: boolean; module?: boolean }
) {
  const $ = cheerio.load(html);

  $("script[src]").each((_, el) => {
    const isAsync = $(el).attr("async") !== undefined;
    if (!isAsync) $(el).remove();
  });

  const attrs = [];
  if (options.defer) attrs.push("defer");
  if (options.module) attrs.push(`type="module"`);

  $("body").append(
    `<script src="${jsPath}" ${attrs.join(" ")}></script>`
  );

  return $.html().toString();
}
