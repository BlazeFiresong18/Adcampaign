const crypto = require("crypto");

const generateTrackingCode = () => {
  return crypto.randomBytes(6).toString("hex");
};

module.exports = generateTrackingCode;
