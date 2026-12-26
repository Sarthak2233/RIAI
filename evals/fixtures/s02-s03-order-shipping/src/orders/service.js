import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function markOrderShipped(db, orderId, trackingNumber) {
  const { rows } = await db.query(
    "UPDATE orders SET status = 'shipped', tracking_number = $1, updated_at = NOW() WHERE id = $2 RETURNING *",
    [trackingNumber, orderId]
  );
  const order = rows[0];
  if (!order) throw new Error("Order not found");
  return order;
}
