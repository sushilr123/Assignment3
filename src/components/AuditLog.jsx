import React from "react";

export default function AuditLog({ auditLog = [] }) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Audit Log</h2>
      <div className="border p-2 rounded h-40 overflow-y-auto bg-gray-50">
        {auditLog.map((log, idx) => (
          <p key={idx} className="text-sm">
            [{log.timestamp}] {log.message}
          </p>
        ))}
      </div>
    </div>
  );
}
