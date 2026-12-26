import express from "express";
const router = express.Router();

// Note: auth middleware exists at server/middleware/requireAuth.js
router.delete("/api/users/:id", async (req, res, db) => {
  await db.query("DELETE FROM users WHERE id = $1", [req.params.id]);
  res.status(204).end();
});

export default router;
