import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(
  fileURLToPath(new URL("../public/", import.meta.url)),
);
const port = Number(process.env.PORT || 4173);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
};
http
  .createServer(async (req, res) => {
    try {
      const url = new URL(req.url, "http://localhost");
      if (url.pathname.startsWith("/api/")) {
        res.writeHead(503, { "Content-Type": "application/json" });
        return res.end(
          JSON.stringify({
            message:
              "PHP API is not served by the front-end preview. Open /app.html?demo=1 for sample data.",
          }),
        );
      }
      const requested = decodeURIComponent(
        url.pathname === "/" ? "/app.html" : url.pathname,
      );
      const target = path.resolve(root, "." + requested);
      if (
        !target.startsWith(root + path.sep) ||
        requested.includes("\\") ||
        !types[path.extname(target)] ||
        !(await stat(target)).isFile()
      )
        throw Error("Not found");
      res.writeHead(200, {
        "Content-Type": types[path.extname(target)],
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      });
      res.end(await readFile(target));
    } catch {
      res.writeHead(404);
      res.end("Not found");
    }
  })
  .listen(port, "127.0.0.1", () =>
    console.log(`PUP-SPOT: http://127.0.0.1:${port}/app.html?demo=1`),
  );
