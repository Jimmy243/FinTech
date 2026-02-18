const {
  createClient,
  getClients,
  submitKYC,
  verifyKYC
} = require("../services/client.service.js");

exports.createClientController = async (req, res) => {
  try {
    const client = await createClient(req.body);
    res.status(201).json(client);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getClientsController = async (req, res) => {
  const clients = await getClients(req.user.branch);
  res.json(clients);
};

exports.submitKYCController = async (req, res) => {
  try {
    const kyc = await submitKYC(req.params.clientId, req.body);
    res.status(201).json(kyc);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.verifyKYCController = async (req, res) => {
  try {
    const kyc = await verifyKYC(req.params.kycId, req.user.id);
    res.json(kyc);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
