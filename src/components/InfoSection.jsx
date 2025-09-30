import React from "react";

export default function InfoSection() {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mt-6">
      <h2 className="text-xl font-semibold text-indigo-900 mb-4">
        How Secure Tendering Works
      </h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-2">
            🔒 Security Features
          </h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>• Cryptographic hash commitments prevent bid manipulation</li>
            <li>• Secret salt values ensure privacy during submission</li>
            <li>• Two-phase process: submit encrypted, reveal verified</li>
            <li>• Complete audit trail for transparency</li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-2">
            📋 Process Steps
          </h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>
              • <strong>Submission Phase:</strong> Vendors submit encrypted bids
            </li>
            <li>
              • <strong>Reveal Phase:</strong> Vendors reveal their actual bids
            </li>
            <li>
              • <strong>Winner Selection:</strong> Lowest valid bid wins
            </li>
            <li>
              • <strong>Audit Log:</strong> All actions are recorded
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-4 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> This is a demonstration of a secure sealed-bid
          auction system. In production, additional security measures would be
          implemented including digital signatures, timestamp authorities, and
          distributed verification mechanisms.
        </p>
      </div>
    </div>
  );
}
