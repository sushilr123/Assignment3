const CryptoUtils = {
  hashBid: (amount, salt) => {
    const str = amount + salt;
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash;
    }
    return Math.abs(hash).toString(16).padStart(16, "0");
  },

  verifyHash: (amount, salt, storedHash) => {
    const calculatedHash = CryptoUtils.hashBid(amount, salt);
    return calculatedHash === storedHash;
  },
};

export default CryptoUtils;
