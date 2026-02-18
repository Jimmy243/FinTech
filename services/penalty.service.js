const LoanSchedule = require("../models/LoanSchedule.js");
const Penalty = require("../models/Penalty.js");

const DAILY_PENALTY_RATE = 0.01; // 1% per day

exports.applyOverduePenalties = async () => {
  const today = new Date();

  const overdueSchedules = await LoanSchedule.find({
    dueDate: { $lt: today },
    status: "PENDING"
  });

  for (const schedule of overdueSchedules) {
    const daysLate =
      Math.floor((today - schedule.dueDate) / (1000 * 60 * 60 * 24));

    const penaltyAmount =
      schedule.totalDue * DAILY_PENALTY_RATE * daysLate;

    schedule.status = "OVERDUE";
    await schedule.save();

    await Penalty.create({
      loan: schedule.loan,
      schedule: schedule._id,
      amount: penaltyAmount,
      reason: `Late payment: ${daysLate} days`
    });
  }
};
