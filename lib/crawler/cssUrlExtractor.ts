export function extractCssUrls(css: string) {
  const urls: string[] = [];
  const regex = /url\((['"]?)(.*?)\1\)/g;

  let match;
  while ((match = regex.exec(css)) !== null) {
    const url = match[2];
    if (!url) continue;

    // Skip data URIs
    if (url.startsWith("data:")) continue;

    urls.push(url);
  }

  return urls;
}
