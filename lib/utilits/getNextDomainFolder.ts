import fs from "fs";
import path from "path";

export function getNextDomainFolder(domain: string) {
  const basePath = path.join(process.cwd(), "tmp/output");

  // first run → no suffix
  let folderName = domain;
  let counter = 0;

  while (
    fs.existsSync(path.join(basePath, folderName))
  ) {
    counter++;
    folderName = `${domain}-${counter}`;
  }

  return folderName;
}