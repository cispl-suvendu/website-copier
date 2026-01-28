import fs from "fs";
import path from "path";
import archiver from "archiver";

export async function zipOutputFolder(
  sourceDir: string,
  zipPath: string
): Promise<void> {
  return new Promise((resolve, reject) => {
    const output = fs.createWriteStream(zipPath);
    const archive = archiver("zip", { zlib: { level: 9 } });

    archive.on("error", err => reject(err));
    output.on("close", () => resolve());

    archive.pipe(output);
    archive.directory(sourceDir, false);
    archive.finalize();
  });
}
