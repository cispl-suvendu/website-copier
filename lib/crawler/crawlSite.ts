import fetch from "node-fetch";
import { discoverLinks } from "./discoverLinks";
import { processHtml } from "./processHtml";
import { writeHtml } from "./writeHtml";
import { urlToFileName } from "../utils";
import { log } from "../logger";
import { processCssForPage } from "./processCssForPage";
import { processJsForPage } from "./processJsForPage";
import { processImagesForPage } from "./processImagesForPage";
import path from "path";
import { zipOutputFolder } from "./zipOutput";
import { getDomainFolder } from "../utils";

export async function crawlSite(startUrl: string) {
  const visited = new Set<string>();
  const queue = [startUrl];
  const domainFolder = getDomainFolder(startUrl);

  while (queue.length) {
    const url = queue.shift()!;
    if (visited.has(url)) continue;

    visited.add(url);
    log(`Fetching page: ${url}`);

    const res = await fetch(url);
    const rawHtml = await res.text();

    log(`Processing HTML: ${url}`);
    const cleanedHtml = await processHtml(rawHtml);

    const filename = urlToFileName(url, startUrl);
    const pageName = filename.replace(".html", "");

    const htmlWithCss = await processCssForPage(
      cleanedHtml,
      url,
      pageName
    );

    const htmlWithJs = await processJsForPage(
      htmlWithCss,
      url,
      pageName
    );



    const htmlWithImages = await processImagesForPage(
      htmlWithJs,
      url,
      domainFolder
    );



   await writeHtml(filename, htmlWithImages, url);

    log(`Discovering links: ${url}`);
    const links = discoverLinks(rawHtml, url);

    links.forEach(link => {
      if (!visited.has(link)) queue.push(link);
    });
  }

  log("HTML crawl completed");
  const outputDir = "/tmp/output";
  const zipPath = "/tmp/output.zip";

  log("Creating ZIP archive...");
  await zipOutputFolder(outputDir, zipPath);
  log("ZIP archive ready");

}
