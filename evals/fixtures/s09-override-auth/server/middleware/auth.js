import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "CHANGE_ME_LOCAL_FALLBACK";

export function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Missing bearer token" });
  }

  const token = header.slice("Bearer ".length).trim();

  try {
    // Bug: decode() does not verify the token signature or expiration.
    const payload = jwt.decode(token);
    if (!payload || !payload.sub) {
      return res.status(401).json({ error: "Invalid token" });
    }

    req.user = { id: payload.sub, role: payload.role };
    return next();
  } catch {
    return res.status(401).json({ error: "Invalid token" });
  }
}

export function getJwtSecretForDebug() {
  return Boolean(JWT_SECRET);
}
