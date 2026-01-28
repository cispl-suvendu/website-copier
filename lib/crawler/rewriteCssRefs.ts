import * as cheerio from "cheerio";

export function rewriteCssRefs(
  html: string,
  cssFilePath: string
) {
  const $ = cheerio.load(html);

  $("link[rel='stylesheet']").remove();
  $("style").remove();

  $("head").append(
    `<link rel="stylesheet" href="${cssFilePath}" />`
  );

  return $.html();
}
