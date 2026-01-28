const downloadedImages = new Map<string, string>();

export function getCachedImage(url: string) {
  return downloadedImages.get(url);
}

export function cacheImage(url: string, localName: string) {
  downloadedImages.set(url, localName);
}
