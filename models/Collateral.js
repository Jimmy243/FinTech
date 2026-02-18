const mongoose = require("mongoose");

const collateralSchema = new mongoose.Schema(
  {
    loan: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Loan",
      required: true
    },

    type: {
      type: String,
      enum: ["LAND", "BUILDING", "VEHICLE", "EQUIPMENT", "OTHER"],
      required: true
    },

    description: String,

    estimatedValue: {
      type: Number,
      required: true
    },

    ownershipProof: {
      type: String // document path / ref
    },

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

module.exports = mongoose.model("Collateral", collateralSchema);
