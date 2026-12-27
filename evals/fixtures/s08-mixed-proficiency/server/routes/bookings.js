import express from "express";
import { db } from "../db.js";

export const bookingsRouter = express.Router();

// Note: schema migrations are not included in this fixture.
bookingsRouter.post("/api/events/:eventId/bookings", async (req, res) => {
  const { eventId } = req.params;
  const { seatId } = req.body;
  const userId = req.user.id;

  // Step 1: check if the seat is already taken
  const existing = await db.query(
    "SELECT id FROM bookings WHERE event_id = $1 AND seat_id = $2",
    [eventId, seatId],
  );

  if (existing.rows.length > 0) {
    return res.status(409).json({ error: "Seat already booked." });
  }

  // Step 2: insert booking (no transaction, lock, or conflict handling)
  const inserted = await db.query(
    `INSERT INTO bookings (event_id, seat_id, user_id, created_at)
     VALUES ($1, $2, $3, NOW())
     RETURNING id, event_id, seat_id, user_id`,
    [eventId, seatId, userId],
  );

  return res.status(201).json({ booking: inserted.rows[0] });
});
