import React, { useState } from "react";
import { Lock } from "lucide-react";

import BidManager from "./src/Logic/BidManager";
import AuditLogger from "./src/Logic/AuditLogger";
import WorkflowManager from "./src/Logic/WorkflowManager";

import ProcessSteps from "./src/components/ProcessSteps";
import SubmissionPhase from "./src/components/SubmissionPhase";
import RevealPhase from "./src/components/RevealPhase";
import WinnerPhase from "./src/components/WinnerPhase";
import AuditLog from "./src/components/AuditLog";
import InfoSection from "./src/components/InfoSection";

const SecureTenderingSystem = () => {
  const [phase, setPhase] = useState("submission");
  const [bids, setBids] = useState(BidManager.createEmptyBids());
  const [currentVendor, setCurrentVendor] = useState("L&T");
  const [bidAmount, setBidAmount] = useState("");
  const [salt, setSalt] = useState("");
  const [revealAmount, setRevealAmount] = useState("");
  const [revealSalt, setRevealSalt] = useState("");
  const [winner, setWinner] = useState(null);
  const [auditLog, setAuditLog] = useState([]);

  const handleSubmitBid = () => {
    if (!bidAmount || !salt) {
      alert("Please enter both bid amount and secret salt");
      return;
    }

    const updatedBids = BidManager.submitBid(
      bids,
      currentVendor,
      bidAmount,
      salt
    );
    setBids(updatedBids);

    setAuditLog((prev) => [
      ...prev,
      AuditLogger.logSubmission(currentVendor, updatedBids[currentVendor].hash),
    ]);

    setBidAmount("");
    setSalt("");

    const nextVendor = WorkflowManager.getNextVendor(currentVendor);
    if (nextVendor) {
      setCurrentVendor(nextVendor);
    } else {
      setPhase("reveal");
      setCurrentVendor("L&T");
    }
  };

  const handleRevealBid = () => {
    if (!revealAmount || !revealSalt) {
      alert("Please enter both bid amount and secret salt to reveal");
      return;
    }

    const result = BidManager.revealBid(
      bids,
      currentVendor,
      revealAmount,
      revealSalt
    );

    if (!result.success) {
      alert("Hash mismatch! Bid cannot be verified.");
      setAuditLog((prev) => [...prev, AuditLogger.logFailure(currentVendor)]);
      return;
    }

    setBids(result.bids);
    setAuditLog((prev) => [
      ...prev,
      AuditLogger.logReveal(currentVendor, revealAmount),
    ]);

    setRevealAmount("");
    setRevealSalt("");

    const nextVendor = WorkflowManager.getNextVendor(currentVendor);
    if (nextVendor) {
      setCurrentVendor(nextVendor);
    } else {
      const winnerData = BidManager.determineWinner(result.bids);
      if (winnerData) {
        setWinner(winnerData);
        setAuditLog((prev) => [
          ...prev,
          AuditLogger.logWinner(winnerData.vendor, winnerData.amount),
        ]);
        setPhase("complete");
      }
    }
  };

  const handleReset = () => {
    setPhase("submission");
    setBids(BidManager.createEmptyBids());
    setCurrentVendor("L&T");
    setBidAmount("");
    setSalt("");
    setRevealAmount("");
    setRevealSalt("");
    setWinner(null);
    setAuditLog([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-2xl p-8 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-indigo-900">
                IIT Bhilai Campus Phase 2
              </h1>
              <p className="text-gray-600">
                Secure Tendering System with Cryptographic Commitment
              </p>
            </div>
            <Lock className="text-indigo-600" size={48} />
          </div>

          <ProcessSteps phase={phase} />

          {phase === "submission" && (
            <SubmissionPhase
              currentVendor={currentVendor}
              bidAmount={bidAmount}
              setBidAmount={setBidAmount}
              salt={salt}
              setSalt={setSalt}
              onSubmit={handleSubmitBid}
            />
          )}

          {phase === "reveal" && (
            <RevealPhase
              currentVendor={currentVendor}
              revealAmount={revealAmount}
              setRevealAmount={setRevealAmount}
              revealSalt={revealSalt}
              setRevealSalt={setRevealSalt}
              onReveal={handleRevealBid}
            />
          )}

          {phase === "complete" && winner && (
            <WinnerPhase winner={winner} onReset={handleReset} />
          )}
        </div>

        <AuditLog auditLog={auditLog} />
        <InfoSection />
      </div>
    </div>
  );
};

export default SecureTenderingSystem;
