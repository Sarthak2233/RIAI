import express from "express";

export const ordersV2Router = express.Router();

ordersV2Router.post("/api/v2/orders", async (req, res) => {
  const { items } = req.body ?? {};
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "items required" });
  }
  return res.status(201).json({ status: "created", version: 2 });
});
