import fs from "fs/promises";
import path from "path";
import prettier from "prettier";
import { log } from "../logger";

export async function writeJs(
  filename: string,
  jsContent: string,
  domainFolder: string
) {
  const outputPath = path.join(
    process.cwd(),
    "tmp/output",
    domainFolder,
    "assets/js",
    filename
  );

  await fs.mkdir(path.dirname(outputPath), { recursive: true });

  let output = jsContent;

  try {
    output = await prettier.format(jsContent, {
      parser: "babel",
    });
  } catch {
    log(`⚠️ JS beautify failed (${filename}), writing raw JS`);
  }

  await fs.writeFile(outputPath, output, "utf-8");
  log(`JS written → ${domainFolder}/assets/js/${filename}`);
}
