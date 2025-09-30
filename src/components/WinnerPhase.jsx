import React from "react";

export default function WinnerPhase({ winner }) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Winner Selection</h2>
      {winner ? (
        <p>
          🎉 Winner is <strong>{winner.vendor}</strong> with amount{" "}
          <strong>{winner.amount}</strong>
        </p>
      ) : (
        <p>No valid bids found.</p>
      )}
    </div>
  );
}
