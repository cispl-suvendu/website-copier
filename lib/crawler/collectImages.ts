import * as cheerio from "cheerio";

export type ImageRef = {
  attr: "src" | "srcset";
  value: string;
};

export function collectImages(html: string) {
  const $ = cheerio.load(html);
  const images: ImageRef[] = [];

  $("img[src]").each((_, el) => {
    const src = $(el).attr("src");
    if (src) images.push({ attr: "src", value: src });
  });

  $("source[srcset]").each((_, el) => {
    const srcset = $(el).attr("srcset");
    if (srcset) images.push({ attr: "srcset", value: srcset });
  });

  return images;
}
