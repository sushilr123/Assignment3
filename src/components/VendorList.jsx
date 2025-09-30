import React from "react";

export default function VendorList({ vendors, bids }) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Vendors</h2>
      <ul>
        {vendors.map((vendor, idx) => {
          const bid = bids.find((b) => b.vendor === vendor);
          return (
            <li
              key={idx}
              className={`p-2 rounded mb-1 
              ${bid ? "bg-green-100" : "bg-gray-100"}`}
            >
              {vendor} {bid ? "✅" : "❌"}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
