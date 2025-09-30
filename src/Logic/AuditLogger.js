const createEntry = (message) => ({
  timestamp: new Date().toLocaleTimeString(),
  message,
});

const AuditLogger = {
  logSubmission: (vendor, hash) =>
    createEntry(`${vendor} submitted commitment hash: ${hash}`),

  logReveal: (vendor, amount) =>
    createEntry(`${vendor} revealed bid: ₹${amount} crores – VERIFIED ✓`),

  logFailure: (vendor) =>
    createEntry(`${vendor} FAILED verification – Hash mismatch!`),

  logWinner: (vendor, amount) =>
    createEntry(
      `CONTRACT AWARDED to ${vendor} with lowest bid of ₹${amount} crores`
    ),
};

export default AuditLogger;
