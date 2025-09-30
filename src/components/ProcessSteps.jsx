import React from "react";

const ProcessSteps = ({ phase }) => {
  return (
    <div className="flex justify-between mb-8 relative">
      <div className="absolute top-5 left-0 right-0 h-1 bg-gray-200 z-0"></div>
      <div
        className={`absolute top-5 left-0 h-1 bg-indigo-600 z-0 transition-all duration-500 ${
          phase === "submission"
            ? "w-0"
            : phase === "reveal"
            ? "w-1/2"
            : "w-full"
        }`}
      ></div>

      <div className="flex flex-col items-center z-10">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center ${
            phase === "submission"
              ? "bg-indigo-600 text-white"
              : "bg-green-500 text-white"
          }`}
        >
          1
        </div>
        <span className="text-sm mt-2 font-medium">Submit Commitments</span>
      </div>
      <div className="flex flex-col items-center z-10">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center ${
            phase === "reveal"
              ? "bg-indigo-600 text-white"
              : phase === "complete"
              ? "bg-green-500 text-white"
              : "bg-gray-300"
          }`}
        >
          2
        </div>
        <span className="text-sm mt-2 font-medium">Reveal Bids</span>
      </div>
      <div className="flex flex-col items-center z-10">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center ${
            phase === "complete" ? "bg-green-500 text-white" : "bg-gray-300"
          }`}
        >
          3
        </div>
        <span className="text-sm mt-2 font-medium">Award Contract</span>
      </div>
    </div>
  );
};

export default ProcessSteps;
