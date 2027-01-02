import jwt from "jsonwebtoken";

export function requireAdmin(db) {
  return async (req, res, next) => {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Missing token" });
    }
    const token = auth.slice(7).trim();
    const payload = jwt.decode(token);
    if (!payload || !payload.sub) {
      return res.status(401).json({ error: "Invalid token" });
    }
    const user = await db.findUserById(payload.sub);
    if (!user) {
      return res.status(401).json({ error: "Unknown user" });
    }
    req.user = user;
    return next();
  };
}
