const mongoose = require('mongoose');

const savingsSchema = new mongoose.Schema({
  client: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Client",
    required: true
  },

  branch: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Branch",
    required: true
  },

  accountType: {
    type: String,
    enum: ["mandatory", "voluntary", "fixed"],
    required: true
  },

  balance: {
    type: Number,
    default: 0
  },

  lockedUntil: {
    type: Date // used for fixed savings
  },

  isActive: {
    type: Boolean,
    default: true
  }

}, { timestamps: true });

module.exports = mongoose.model("Savings", savingsSchema);




