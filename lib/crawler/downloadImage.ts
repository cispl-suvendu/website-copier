import fs from "fs/promises";
import path from "path";
import fetch from "node-fetch";
import { log } from "../logger";

export async function downloadImage(
  imageUrl: string,
  pageUrl: string,
  domainFolder: string
): Promise<string> {
  const absoluteUrl = new URL(imageUrl, pageUrl).href;
  const fileName = path.basename(new URL(absoluteUrl).pathname);

  const outputPath = path.join(
    process.cwd(),
    "tmp/output",
    domainFolder,
    "assets/images",
    fileName
  );

  try {
    const res = await fetch(absoluteUrl);
    if (!res.ok) {
      log(`⚠️ Failed to download image: ${absoluteUrl}`);
      return fileName;
    }

    const buffer = Buffer.from(await res.arrayBuffer());

    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, buffer);

    log(`Image saved → ${domainFolder}/assets/images/${fileName}`);
    return fileName;
  } catch (err: any) {
    log(`⚠️ Image download error: ${absoluteUrl}`);
    return fileName;
  }
}
