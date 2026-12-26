export async function resetPassword(req, res, db, hashPassword) {
  const { token, newPassword } = req.body;
  const { rows } = await db.query("SELECT user_id FROM password_resets WHERE token = $1", [token]);
  if (!rows[0]) return res.status(400).json({ error: "Invalid token" });
  const hash = await hashPassword(newPassword);
  await db.query("UPDATE users SET password_hash = $1 WHERE id = $2", [hash, rows[0].user_id]);
  return res.json({ ok: true });
}
