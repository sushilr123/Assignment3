import React from "react";

export default function SubmissionPhase({
  currentVendor,
  bidAmount,
  setBidAmount,
  salt,
  setSalt,
  onSubmit,
}) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">
        {currentVendor}'s Turn to Submit Bid
      </h2>
      <input
        type="number"
        placeholder="Enter bid amount"
        value={bidAmount}
        onChange={(e) => setBidAmount(e.target.value)}
        className="border p-2 rounded w-full mb-2"
      />
      <input
        type="text"
        placeholder="Enter random salt"
        value={salt}
        onChange={(e) => setSalt(e.target.value)}
        className="border p-2 rounded w-full mb-2"
      />
      <button onClick={onSubmit} className="bg-blue-500 text-white p-2 rounded">
        Submit Commitment
      </button>
    </div>
  );
}
