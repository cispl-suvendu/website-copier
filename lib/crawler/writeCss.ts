import fs from "fs/promises";
import path from "path";
import prettier from "prettier";
import { log } from "../logger";

export async function writeCss(
  filename: string,
  cssContent: string,
  domainFolder: string
) {
  const outputPath = path.join(
    process.cwd(),
    "tmp/output",
    domainFolder,
    "assets/css",
    filename
  );

  await fs.mkdir(path.dirname(outputPath), { recursive: true });

  let output = cssContent;

  try {
    output = await prettier.format(cssContent, {
      parser: "css",
    });
  } catch {
    log(`⚠️ CSS beautify failed (${filename}), writing raw CSS`);
  }

  await fs.writeFile(outputPath, output, "utf-8");
  log(`CSS written → ${domainFolder}/assets/css/${filename}`);
}
