import express from "express";
import { db } from "../db.js";

export const internalRouter = express.Router();

internalRouter.get("/internal/export-users", async (_req, res) => {
  const result = await db.query("SELECT * FROM users ORDER BY created_at DESC");
  return res.json({ users: result.rows });
});
