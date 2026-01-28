import fetch from "node-fetch";
import { URL } from "url";
import { log } from "../logger";

export async function downloadJs(
  src: string,
  pageUrl: string
) {
  try {
    const absoluteUrl = new URL(src, pageUrl).href;
    log(`Downloading JS: ${absoluteUrl}`);

    const res = await fetch(absoluteUrl);
    return await res.text();
  } catch {
    log(`Failed JS download: ${src}`);
    return "";
  }
}
