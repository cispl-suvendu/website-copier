import fs from "fs";
import path from "path";
import fetch from "node-fetch";
import { ensureDir } from "../fsUtils";
import { log } from "../logger";

export async function downloadCssAsset(
  assetUrl: string,
  parentUrl: string,
  type: "font" | "image"
): Promise<string | null> {
  try {
    const absoluteUrl = new URL(assetUrl, parentUrl).href;

    const fileName = path.basename(
      absoluteUrl.split("?")[0] // remove cache-busters
    );

    const folder =
      type === "font" ? "assets/fonts" : "assets/images";

    const outputDir = path.join("/tmp/output", folder);
    await ensureDir(outputDir);

    const outputPath = path.join(outputDir, fileName);
    const publicPath = `/${folder}/${fileName}`;

    /* ----------------------------
       ✅ De-duplication check
    ----------------------------- */
    if (fs.existsSync(outputPath)) {
      log(`Using cached ${type}: ${fileName}`);
      return publicPath;
    }

    /* ----------------------------
       Download asset
    ----------------------------- */
    log(`Downloading ${type}: ${absoluteUrl}`);
    const res = await fetch(absoluteUrl);

    if (!res.ok) {
      log(`⚠️ Failed to download ${type}: ${absoluteUrl} (status: ${res.status})`);
      return null; // Do NOT throw
    }

    const buffer = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(outputPath, buffer);

    return publicPath;
  } catch (err: any) {
    log(`⚠️ Error downloading ${type}: ${assetUrl} — ${err.message}`);
    return null;
  }
}
