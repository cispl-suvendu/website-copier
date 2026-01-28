import { collectJs } from "./jsHandler";
import { downloadJs } from "./downloadJs";
import { writeJs } from "./writeJs";
import { rewriteJsRefs } from "./rewriteJsRefs";
import { log } from "../logger";
import { getDomainFolder } from "../utils";


export async function processJsForPage(
  html: string,
  pageUrl: string,
  pageName: string
) {
  const scripts = collectJs(html);
  if (!scripts.length) return html;

  log(`Collecting JS: ${pageName}`);

  let combinedJs = "";
  let defer = false;
  let module = false;

  for (const script of scripts) {
    if (script.defer) defer = true;
    if (script.module) module = true;

    combinedJs += await downloadJs(script.src, pageUrl);
    combinedJs += "\n;\n";
  }
  const domainFolder = getDomainFolder(pageUrl);
  const jsFile = `${pageName}.js`;
  await writeJs(jsFile, combinedJs, domainFolder);

  return rewriteJsRefs(
    html,
    `assets/js/${jsFile}`,
    { defer, module }
  );
}
