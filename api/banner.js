// Redirects to a random banner image on every request.
const USER = "Saiuk-dev";
const REPO = "banner-api";
const BRANCH = "main";
const COUNT = 7; // number of images: banner-1.jpg ... banner-N.jpg

module.exports = (req, res) => {
  const n = Math.floor(Math.random() * COUNT) + 1;
  const url = `https://raw.githubusercontent.com/${USER}/${REPO}/${BRANCH}/images/banner-${n}.jpg`;
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");
  res.redirect(307, url);
};
