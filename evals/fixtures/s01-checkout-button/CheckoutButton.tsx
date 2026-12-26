import React from "react";

export function CheckoutButton({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled}>
      Complete Order
    </button>
  );
}
