import { collectImages } from "./collectImages";
import { downloadImage } from "./downloadImage";
import { rewriteImageRefs } from "./rewriteImageRefs";
import { log } from "../logger";

export async function processImagesForPage(
  html: string,
  pageUrl: string,
  domainFolder: string
) {
  const images = collectImages(html);
  if (!images.length) return html;

  log(`Processing images`);

  const replacements = new Map<string, string>();

  for (const img of images) {
    const localName = await downloadImage(
      img.value,
      pageUrl,
      domainFolder
    );

    replacements.set(
      img.value,
      `assets/images/${localName}`
    );
  }

  return rewriteImageRefs(html, replacements);
}
