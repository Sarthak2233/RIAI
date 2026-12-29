import express from "express";
import { db } from "../db.js";

export const stripeWebhookRouter = express.Router();

// Note: parses JSON directly; no raw-body HMAC signature verification or event dedupe.
stripeWebhookRouter.post("/webhooks/stripe", express.json(), async (req, res) => {
  const event = req.body;
  if (event.type === "invoice.paid") {
    await db.query(
      "UPDATE subscriptions SET status = 'active' WHERE customer_id = $1",
      [event.data.object.customer],
    );
  }
  return res.status(200).json({ received: true });
});
