import path from "path";
import { crawlSite } from "@/lib/crawler/crawlSite";
import { zipOutputFolder } from "@/lib/zip/zipOutputFolder";
import { log } from "@/lib/logger";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const { url } = await req.json();

  const domainFolder = new URL(url).hostname.replace(/^www\./, "");

  log("Crawler started");
  log(`Domain folder: ${domainFolder}`);

  await crawlSite(url);

  log("Crawler finished");

  // ✅ STEP 10: ZIP creation (ONLY here)
  const zipPath = path.join(
    process.cwd(),
    "tmp/output",
    `${domainFolder}.zip`
  );

  await zipOutputFolder(
    path.join(process.cwd(), "tmp/output", domainFolder),
    zipPath
  );

  log("ZIP archive ready");

  return Response.json({ done: true });
}
