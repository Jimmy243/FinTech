const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: mongoose.Schema.Types.ObjectId, ref: "Role" },
  branch: { type: mongoose.Schema.Types.ObjectId, ref: "Branch" },
  status: { type: String, enum: ["active", "blocked"], default: "active" },
  lastLogin: Date
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
