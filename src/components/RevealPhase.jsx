import React from "react";

export default function RevealPhase({
  currentVendor,
  revealAmount,
  setRevealAmount,
  revealSalt,
  setRevealSalt,
  onReveal,
}) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">
        Reveal Bid for {currentVendor}
      </h2>
      <input
        type="number"
        placeholder="Enter bid amount"
        value={revealAmount}
        onChange={(e) => setRevealAmount(e.target.value)}
        className="border p-2 rounded w-full mb-2"
      />
      <input
        type="text"
        placeholder="Enter salt"
        value={revealSalt}
        onChange={(e) => setRevealSalt(e.target.value)}
        className="border p-2 rounded w-full mb-2"
      />
      <button
        onClick={onReveal}
        className="bg-green-500 text-white p-2 rounded"
      >
        Reveal Bid
      </button>
    </div>
  );
}
