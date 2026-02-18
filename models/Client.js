const mongoose = require("mongoose");

const clientSchema = new mongoose.Schema(
  {
    clientType: {
      type: String,
      enum: ["INDIVIDUAL", "GROUP", "SME"],
      required: true
    },

    fullName: {
      type: String,
      required: true,
      trim: true
    },

    phone: {
      type: String,
      required: true
    },

    email: {
      type: String
    },

    address: {
      type: String
    },

    branch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Branch",
      required: true
    },

    riskLevel: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH"],
      default: "LOW"
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Client", clientSchema);
