const LoanSchedule = require("../models/LoanSchedule.js");

export const generateSchedule = async (loan) => {
  const monthlyInterest =
    (loan.approvedAmount * loan.interestRate) / 100 / loan.durationMonths;

  const monthlyPrincipal =
    loan.approvedAmount / loan.durationMonths;

  const schedules = [];

  for (let i = 1; i <= loan.durationMonths; i++) {
    const dueDate = new Date(loan.startDate);
    dueDate.setMonth(dueDate.getMonth() + i);

    schedules.push({
      loan: loan._id,
      installmentNumber: i,
      dueDate,
      principal: monthlyPrincipal,
      interest: monthlyInterest,
      totalDue: monthlyPrincipal + monthlyInterest
    });
  }

  return LoanSchedule.insertMany(schedules);
};
