import CryptoUtils from "./CryptoUtils";

const BidManager = {
  createEmptyBids: () => ({
    "L&T": { amount: "", hash: "", revealed: false },
    "Shapoorji Pallonji": { amount: "", hash: "", revealed: false },
    Hiranandani: { amount: "", hash: "", revealed: false },
  }),

  submitBid: (bids, vendor, amount, salt) => {
    const hash = CryptoUtils.hashBid(amount, salt);
    return {
      ...bids,
      [vendor]: { amount, hash, revealed: false, salt },
    };
  },

  revealBid: (bids, vendor, amount, salt) => {
    const storedHash = bids[vendor].hash;
    const isValid = CryptoUtils.verifyHash(amount, salt, storedHash);

    if (!isValid) {
      return { success: false, bids };
    }

    return {
      success: true,
      bids: {
        ...bids,
        [vendor]: { ...bids[vendor], revealed: true, verifiedAmount: amount },
      },
    };
  },

  determineWinner: (bids) => {
    const revealedBids = Object.entries(bids)
      .filter(([_, bid]) => bid.revealed)
      .map(([vendor, bid]) => ({
        vendor,
        amount: parseFloat(bid.verifiedAmount),
      }))
      .sort((a, b) => a.amount - b.amount);

    return revealedBids.length > 0 ? revealedBids[0] : null;
  },
};

export default BidManager;
