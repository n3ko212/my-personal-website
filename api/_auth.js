const crypto = require("crypto");
const secret = () => process.env.NEWS_SECRET || process.env.NEWS_PASSWORD || "";
const b64 = (s) => Buffer.from(s).toString("base64url");
const mac = (p) => crypto.createHmac("sha256", secret()).update(p).digest("base64url");

function sign(exp) { const p = b64(String(exp)); return p + "." + mac(p); }

function verify(token) {
  if (!secret() || typeof token !== "string") return false;
  const [p, s] = token.split(".");
  if (!p || !s) return false;
  const want = Buffer.from(mac(p)), got = Buffer.from(s);
  if (want.length !== got.length || !crypto.timingSafeEqual(want, got)) return false;
  const exp = Number(Buffer.from(p, "base64url").toString());
  return Number.isFinite(exp) && exp > Date.now();
}

function same(a, b) {
  const h = (x) => crypto.createHash("sha256").update(String(x)).digest();
  return crypto.timingSafeEqual(h(a), h(b));
}

module.exports = { sign, verify, same };
