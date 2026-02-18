const FraudAlert = require("../models/FraudAlert");

exports.getOpenAlerts = async (req, res) => {
  const alerts = await FraudAlert.find({ status: "OPEN" })
    .populate("branch user")
    .sort({ createdAt: -1 });

  res.json(alerts);
};

exports.updateAlertStatus = async (req, res) => {
  const { status } = req.body;

  const alert = await FraudAlert.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );

  res.json(alert);
};
