import express from "express";
import { db } from "../db.js";

export const profileRouter = express.Router();

profileRouter.get("/api/orgs/:orgId/profiles", async (req, res) => {
  const { orgId } = req.params;
  const result = await db.query(
    "SELECT * FROM profiles WHERE org_id = $1 ORDER BY display_name ASC",
    [orgId],
  );
  return res.json({ profiles: result.rows });
});
