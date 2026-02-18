const {
  getPortfolioSummary,
  calculatePAR,
  agingAnalysis
} = require("../services/reports.service.js");

exports.portfolioSummaryController = async (req, res) => {
  res.json(await getPortfolioSummary());
};

exports.parController = async (req, res) => {
  const days = Number(req.params.days);
  res.json(await calculatePAR(days));
};

exports.agingController = async (req, res) => {
  res.json(await agingAnalysis());
};
