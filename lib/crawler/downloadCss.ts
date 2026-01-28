import fetch from "node-fetch";
import { URL } from "url";
import { log } from "../logger";

export async function downloadCss(
  href: string,
  pageUrl: string
) {
  try {
    const absoluteUrl = new URL(href, pageUrl).href;
    log(`Downloading CSS: ${absoluteUrl}`);

    const res = await fetch(absoluteUrl);
    return await res.text();
  } catch (err) {
    log(`Failed CSS download: ${href}`);
    return "";
  }
}
