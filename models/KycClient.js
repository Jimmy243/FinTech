const mongoose = require("mongoose");

const kycSchema = new mongoose.Schema(
  {
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Client",
      required: true
    },

    documentType: {
      type: String,
      enum: ["NATIONAL_ID", "PASSPORT", "VOTER_CARD", "BUSINESS_REG"],
      required: true
    },

    documentNumber: {
      type: String,
      required: true
    },

    documentUrl: {
      type: String
    },

    issuedDate: {
      type: Date
    },

    expiryDate: {
      type: Date
    },

    status: {
      type: String,
      enum: ["PENDING", "VERIFIED", "REJECTED"],
      default: "PENDING"
    },

    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },

    verifiedAt: {
      type: Date
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("KycClient", kycSchema);
