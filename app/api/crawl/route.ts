import path from "path";
import { crawlSite } from "@/lib/crawler/crawlSite";
import { zipOutputFolder } from "@/lib/zip/zipOutputFolder";
import { log } from "@/lib/logger";
import { getNextDomainFolder } from "@/lib/utilits/getNextDomainFolder";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const { url } = await req.json();

  const domain = new URL(url).hostname;
  const domainFolder = getNextDomainFolder(domain);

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
