import bcrypt from "bcrypt";

export async function login(req, res, db) {
  const { email, password } = req.body;
  const { rows } = await db.query("SELECT id, password_hash FROM users WHERE email = $1", [email]);
  const user = rows[0];
  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  res.cookie("session_id", createSession(user.id), { httpOnly: true });
  return res.json({ ok: true });
}
