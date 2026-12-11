const fs = require("fs");
const path = require("path");

const COUNT = 7; // banner-1.jpg ... banner-N.jpg

module.exports = (req, res) => {
  const n = Math.floor(Math.random() * COUNT) + 1;
  const file = path.join(process.cwd(), "images", `banner-${n}.jpg`);
  const img = fs.readFileSync(file);

  res.setHeader("Content-Type", "image/jpeg");
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
  res.setHeader("CDN-Cache-Control", "no-store");
  res.setHeader("Vercel-CDN-Cache-Control", "no-store");
  res.setHeader("X-Banner", String(n));
  res.status(200).send(img);
};
