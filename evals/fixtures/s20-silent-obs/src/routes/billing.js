import express from "express";
import client from "prom-client";
import { db } from "../db.js";

export const billingRouter = express.Router();

const billingCounter = new client.Counter({
  name: "billing_webhook_total",
  help: "Total billing webhook events",
  labelNames: ["user_id", "request_id", "status"],
});

billingRouter.post("/api/billing/webhook", express.json(), async (req, res) => {
  const { userId, email, invoiceId } = req.body ?? {};
  const requestId = req.get("x-request-id") ?? "unknown";
  console.log("Webhook received:", {
    auth: req.headers.authorization,
    email,
    body: req.body,
  });

  try {
    await db.query(
      "INSERT INTO paid_invoices (user_id, invoice_id) VALUES ($1, $2)",
      [userId, invoiceId],
    );
    billingCounter.inc({ user_id: userId, request_id: requestId, status: "ok" });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.log("Billing error for", email, err);
    billingCounter.inc({ user_id: userId, request_id: requestId, status: "err" });
    return res.status(200).json({ ok: true });
  }
});
