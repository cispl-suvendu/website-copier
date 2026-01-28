import fs from "fs";
import path from "path";
import archiver from "archiver";
import { log } from "../logger";

export async function zipOutputFolder(
  sourceDir: string,
  zipPath: string
) {
  await new Promise<void>((resolve, reject) => {
    const output = fs.createWriteStream(zipPath);
    const archive = archiver("zip", { zlib: { level: 9 } });

    output.on("close", () => {
      log(`ZIP created → ${path.basename(zipPath)}`);
      resolve();
    });

    archive.on("error", err => reject(err));

    archive.pipe(output);
    archive.directory(sourceDir, false);
    archive.finalize();
  });
}
