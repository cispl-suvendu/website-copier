import { extractCssUrls } from "./cssUrlExtractor";
import { downloadCssAsset } from "./downloadCssAsset";
import { isGoogleFont } from "./isGoogleFont";

const FONT_EXTENSIONS = [
  ".woff",
  ".woff2",
  ".ttf",
  ".otf",
  ".eot",
];

export async function processCssAssets(
  cssContent: string,
  cssFileUrl: string
) {
  const urls = extractCssUrls(cssContent);
  let updatedCss = cssContent;

  for (const url of urls) {
    if (isGoogleFont(url)) continue;

    const lower = url.toLowerCase();
    const isFont = FONT_EXTENSIONS.some(ext =>
      lower.endsWith(ext)
    );

    const localPath = await downloadCssAsset(
      url,
      cssFileUrl,
      isFont ? "font" : "image"
    );

    updatedCss = updatedCss.replaceAll(
      `url(${url})`,
      `url(${localPath})`
    );
  }

  return updatedCss;
}
