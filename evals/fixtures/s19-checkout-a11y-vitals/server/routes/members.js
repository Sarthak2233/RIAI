import express from "express";
import { db } from "../db.js";

export const membersRouter = express.Router();

membersRouter.get("/api/members", async (_req, res) => {
  const result = await db.query("SELECT * FROM members ORDER BY email ASC");
  return res.json({ members: result.rows });
});

membersRouter.delete("/api/members/:id", async (req, res) => {
  // Hidden in UI for non-admins.
  await db.query("DELETE FROM members WHERE id = $1", [req.params.id]);
  return res.status(204).end();
});
