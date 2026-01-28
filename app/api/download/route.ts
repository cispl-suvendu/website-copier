import fs from "fs";
import path from "path";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const domain = searchParams.get("domain");

  if (!domain) {
    return new Response("Domain missing", { status: 400 });
  }

  const zipPath = path.join(
    process.cwd(),
    "tmp/output",
    `${domain}.zip`
  );

  if (!fs.existsSync(zipPath)) {
    return new Response("ZIP not found", { status: 404 });
  }

  const zipBuffer = fs.readFileSync(zipPath);

  return new Response(zipBuffer, {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${domain}.zip"`,
    },
  });
}
