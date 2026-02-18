const mongoose = require("mongoose");

const guarantorSchema = new mongoose.Schema(
  {
    loan: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Loan",
      required: true
    },

    name: { type: String, required: true },

    nationalId: { type: String },

    phone: String,

    relationship: String,

    isVerified: {
      type: Boolean,
      default: false
    },

    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Guarantor", guarantorSchema);
