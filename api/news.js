const { verify } = require("./_auth");
const posts = require("./_news");

module.exports = (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const token = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  if (!verify(token)) return res.status(401).json({ error: "Please log in." });
  const sorted = [...posts].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  return res.status(200).json({ posts: sorted });
};
