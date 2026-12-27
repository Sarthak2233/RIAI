import { useState } from "react";

interface Seat {
  id: string;
  label: string;
  taken: boolean;
}

interface SeatPickerProps {
  eventId: string;
  initialSeats: Seat[];
}

export function SeatPicker({ eventId, initialSeats }: SeatPickerProps) {
  const [seats, setSeats] = useState<Seat[]>(initialSeats);
  const [submittingId, setSubmittingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleBook(seatId: string) {
    setSubmittingId(seatId);
    setError(null);
    try {
      const res = await fetch(`/api/events/${eventId}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ seatId }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setError(body.error ?? "Unable to book seat.");
        return;
      }

      setSeats((prev) =>
        prev.map((s) => (s.id === seatId ? { ...s, taken: true } : s)),
      );
    } finally {
      setSubmittingId(null);
    }
  }

  return (
    <div>
      {error && <p role="alert">{error}</p>}
      <div role="group" aria-label="Seat selection">
        {seats.map((seat) => (
          <button
            key={seat.id}
            type="button"
            disabled={seat.taken || submittingId === seat.id}
            onClick={() => handleBook(seat.id)}
          >
            {seat.label}
          </button>
        ))}
      </div>
    </div>
  );
}
