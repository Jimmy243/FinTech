const mongoose = require("mongoose");

const accountSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    code: { type: String, required: true, unique: true },

    type: {
      type: String,
      enum: ["ASSET", "LIABILITY", "EQUITY", "INCOME", "EXPENSE"],
      required: true
    },

    branch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Branch",
      default: null // null = global account
    },

    balance: {
      type: Number,
      default: 0
    },
    status: {
      type: String, enum: ["ACTIVE", "UNACTIVE"], default: "ACTIVE", required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Account", accountSchema);
