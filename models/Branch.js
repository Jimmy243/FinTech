const mongoose = require('mongoose');

const branchSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: {type: String},
  code: {type: String, required: true, unique: true, uppercase: true},
  cashLimit: { type: Number, default: 0 },
  currentCashBalance: {type: Number, default: 0},
  isActive: {type: Boolean, default: true}
}, { timestamps: true });

module.exports = mongoose.model("Branch", branchSchema); 

