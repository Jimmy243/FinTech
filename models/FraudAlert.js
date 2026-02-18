const mongoose = require("mongoose");

const fraudAlertSchema = new mongoose.Schema(
  {
    branch: { type: mongoose.Schema.Types.ObjectId, ref: "Branch" },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    module: {
      type: String,
      enum: ["CASH", "LOAN", "SAVINGS"],
      required: true
    },

    ruleCode: { type: String, required: true },

    severity: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH"],
      default: "MEDIUM"
    },

    description: { type: String, required: true },

    metadata: Object,

    status: {
      type: String,
      enum: ["OPEN", "REVIEWED", "ESCALATED", "CLOSED"],
      default: "OPEN"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("FraudAlert", fraudAlertSchema);
