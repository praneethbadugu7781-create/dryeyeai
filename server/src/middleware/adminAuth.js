const crypto = require("crypto");

function signToken(doctorId, secret) {
  const exp = Date.now() + 24 * 60 * 60 * 1000;
  const payload = `${doctorId}:${exp}`;
  const sig = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return `${Buffer.from(payload).toString("base64url")}.${sig}`;
}

function verifyToken(token, secret) {
  if (!token || !secret) return null;
  const [payloadB64, sig] = token.split(".");
  if (!payloadB64 || !sig) return null;
  try {
    const payload = Buffer.from(payloadB64, "base64url").toString("utf8");
    const expected = crypto.createHmac("sha256", secret).update(payload).digest("hex");
    if (sig !== expected) return null;
    const [doctorId, expStr] = payload.split(":");
    if (Date.now() > Number(expStr)) return null;
    return { doctorId };
  } catch {
    return null;
  }
}

function adminAuth(req, res, next) {
  const secret = process.env.ADMIN_SECRET;
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  const session = verifyToken(token, secret);
  if (!session) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  req.doctorId = session.doctorId;
  next();
}

module.exports = { signToken, verifyToken, adminAuth };
