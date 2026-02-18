const mongoose = require('mongoose');

const journalEntrySchema = new mongoose.Schema({
  entryDate: { type: Date, default: Date.now },
  type: String,
  referenceId: mongoose.Schema.Types.ObjectId,
  debitAccount: String,
  creditAccount: String,
  amount: Number,
  branch: { type: mongoose.Schema.Types.ObjectId, ref: "Branch" }
}, { timestamps: true });

module.exports = mongoose.model("JournalEntry", journalEntrySchema);
