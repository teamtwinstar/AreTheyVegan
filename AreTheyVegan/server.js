/* =====================================================================
   AreTheyVegan — minimal zero-dependency static file server.
   Used when the host (e.g. Hostinger Node.js app) runs `npm start`.
   Binds to the host-provided PORT, falling back to 3000 locally.
   Pure static hosts (just serving index.html) don't need this file.
   ===================================================================== */
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "0.0.0.0";

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css":  "text/css; charset=utf-8",
  ".js":   "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg":  "image/svg+xml",
  ".png":  "image/png",
  ".jpg":  "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif":  "image/gif",
  ".ico":  "image/x-icon",
  ".woff": "font/woff",
  ".woff2":"font/woff2",
  ".ttf":  "font/ttf",
  ".txt":  "text/plain; charset=utf-8",
  ".map":  "application/json; charset=utf-8"
};

const server = http.createServer((req, res) => {
  try {
    // Strip query/hash, decode, and normalize to prevent path traversal.
    let urlPath = decodeURIComponent((req.url || "/").split("?")[0].split("#")[0]);
    if (urlPath === "/") urlPath = "/index.html";

    let filePath = path.normalize(path.join(ROOT, urlPath));
    if (!filePath.startsWith(ROOT)) {
      res.writeHead(403); return res.end("Forbidden");
    }

    fs.stat(filePath, (err, stat) => {
      // Fall back to index.html for unknown routes (single-page friendly).
      if (err || stat.isDirectory()) {
        filePath = path.join(ROOT, "index.html");
      }
      const ext = path.extname(filePath).toLowerCase();
      const type = TYPES[ext] || "application/octet-stream";
      res.writeHead(200, { "Content-Type": type });
      fs.createReadStream(filePath)
        .on("error", () => { res.writeHead(404); res.end("Not found"); })
        .pipe(res);
    });
  } catch (e) {
    res.writeHead(500); res.end("Server error");
  }
});

server.listen(PORT, HOST, () => {
  console.log(`AreTheyVegan running at http://${HOST}:${PORT}`);
});
