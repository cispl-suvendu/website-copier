import { collectCss } from "./cssHandler";
import { downloadCss } from "./downloadCss";
import { writeCss } from "./writeCss";
import { rewriteCssRefs } from "./rewriteCssRefs";
import { log } from "../logger";
import { getDomainFolder } from "../utils";

export async function processCssForPage(
  html: string,
  pageUrl: string,
  pageName: string
) {
  log(`Collecting CSS: ${pageName}`);

  const sources = collectCss(html);
  let combinedCss = "";

  for (const src of sources) {
    if (src.type === "external") {
      combinedCss += await downloadCss(src.href, pageUrl);
      combinedCss += "\n";
    } else {
      combinedCss += src.content;
      combinedCss += "\n";
    }
  }

  if (!combinedCss.trim()) {
    return html; // no CSS found
  }

  const cssFile = `${pageName}.css`;
  const domainFolder = getDomainFolder(pageUrl);

  await writeCss(cssFile, combinedCss, domainFolder);

  return rewriteCssRefs(
    html,
    `assets/css/${cssFile}`
  );
}
