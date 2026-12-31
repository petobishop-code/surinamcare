const fs = require("fs");
const path = require("path");

const root = __dirname;
const output = path.join(root, "dist");
const excluded = new Set([".git", ".vercel", "node_modules", "dist", "vercel.json", "build-naver-tracking.cjs"]);
const tag = '<script src="/naver-call-tracking.js" defer></script>';

if (fs.existsSync(output)) throw new Error("Build output directory already exists");
fs.mkdirSync(output, { recursive: true });
for (const name of fs.readdirSync(root)) {
  if (excluded.has(name) || name.startsWith(".")) continue;
  fs.cpSync(path.join(root, name), path.join(output, name), { recursive: true });
  if (!name.endsWith(".html")) continue;
  const destination = path.join(output, name);
  const html = fs.readFileSync(destination, "utf8");
  if (html.includes("</body>") && !html.includes("/naver-call-tracking.js")) {
    fs.writeFileSync(destination, html.replace("</body>", tag + "\n</body>"));
  }
}
if (!fs.existsSync(path.join(output, "index.html")) ||
    !fs.existsSync(path.join(output, "naver-call-tracking.js"))) {
  throw new Error("Missing site entry or Naver tracking script");
}