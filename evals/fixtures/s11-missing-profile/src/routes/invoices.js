import express from "express";
import { db } from "../db.js";

export const invoicesRouter = express.Router();

invoicesRouter.get("/api/tenants/:tenantId/invoices", async (req, res) => {
  const { tenantId } = req.params;
  const result = await db.query(
    "SELECT * FROM invoices WHERE tenant_id = $1 ORDER BY issued_at DESC",
    [tenantId],
  );
  return res.json({ invoices: result.rows });
});
