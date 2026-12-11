const { sign, same } = require("./_auth");
const fails = new Map(); // best-effort throttle (per server instance)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!process.env.NEWS_PASSWORD) return res.status(503).json({ error: "Login isn't set up yet." });

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  const rec = fails.get(ip) || { n: 0, until: 0 };
  if (rec.until > Date.now()) return res.status(429).json({ error: "Too many tries. Wait a few minutes." });

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }
  const password = body && typeof body.password === "string" ? body.password : "";

  if (!password || !same(password, process.env.NEWS_PASSWORD)) {
    rec.n += 1;
    if (rec.n >= 6) { rec.n = 0; rec.until = Date.now() + 5 * 60 * 1000; }
    fails.set(ip, rec);
    await sleep(600);
    return res.status(401).json({ error: "Wrong password." });
  }
  fails.delete(ip);
  const exp = Date.now() + 12 * 60 * 60 * 1000;
  return res.status(200).json({ token: sign(exp), expires: exp });
};
