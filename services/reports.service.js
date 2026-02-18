const Loan = require("../models/Loan.js");
const LoanSchedule = require("../models/LoanSchedule.js");

exports.getPortfolioSummary = async () => {
  const activeLoans = await Loan.find({ status: "ACTIVE" });

  const totalOutstanding = activeLoans.reduce(
    (sum, l) => sum + (l.totalPayable - l.totalRepaid),
    0
  );

  return {
    activeLoans: activeLoans.length,
    totalOutstanding
  };
};


exports.calculatePAR = async (days) => {
  const overdueSchedules = await LoanSchedule.find({
    status: "OVERDUE",
    dueDate: {
      $lt: new Date(Date.now() - days * 24 * 60 * 60 * 1000)
    }
  }).populate("loan");

  const loansAtRisk = new Set();
  let riskAmount = 0;

  overdueSchedules.forEach((s) => {
    loansAtRisk.add(s.loan._id.toString());
    riskAmount += s.totalDue;
  });

  const totalPortfolio = await Loan.aggregate([
    {
      $match: { status: "ACTIVE" }
    },
    {
      $group: {
        _id: null,
        total: {
          $sum: { $subtract: ["$totalPayable", "$totalRepaid"] }
        }
      }
    }
  ]);

  const portfolioValue = totalPortfolio[0]?.total || 0;

  return {
    days,
    loansAtRisk: loansAtRisk.size,
    riskAmount,
    parPercentage:
      portfolioValue > 0
        ? ((riskAmount / portfolioValue) * 100).toFixed(2)
        : 0
  };
};



exports.agingAnalysis = async () => {
  const today = new Date();

  const buckets = {
    current: 0,
    "1_30": 0,
    "31_60": 0,
    "61_90": 0,
    "90_plus": 0
  };

  const schedules = await LoanSchedule.find({ status: "OVERDUE" });

  schedules.forEach((s) => {
    const daysLate = Math.floor(
      (today - s.dueDate) / (1000 * 60 * 60 * 24)
    );

    if (daysLate <= 30) buckets["1_30"] += s.totalDue;
    else if (daysLate <= 60) buckets["31_60"] += s.totalDue;
    else if (daysLate <= 90) buckets["61_90"] += s.totalDue;
    else buckets["90_plus"] += s.totalDue;
  });

  return buckets;
};
