const service = require("../services/endOfDayReport.service");

exports.getEndOfDayReport = async (req, res) => {
  try {
    const report = await service.generateEndOfDayReport(
      req.params.branchId,
      new Date(req.query.date || Date.now())
    );

    res.json(report);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
