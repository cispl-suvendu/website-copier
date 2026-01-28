import fs from "fs/promises";
import path from "path";
import { log } from "../logger";
import { getDomainFolder } from "../utils";

export async function writeHtml(
  filename: string,
  html: string,
  pageUrl: string
) {
  const domainFolder = getDomainFolder(pageUrl);

  const outputDir = path.join(
    process.cwd(),
    "tmp/output",
    domainFolder
  );

  const filePath = path.join(outputDir, filename);

  await fs.mkdir(outputDir, { recursive: true });
  await fs.writeFile(filePath, html, "utf-8");

  log(`HTML written → ${domainFolder}/${filename}`);
}
