const Client = require("../models/Client.js");
const KycClient = require("../models/KycClient.js");

exports.createClient = async (data) => {
  return Client.create(data);
};

exports.getClients = async (branchId) => {
  return Client.find({ branch: branchId }).populate("branch");
};

exports.submitKYC = async (clientId, kycData) => {
  return KycClient.create({
    client: clientId,
    ...kycData
  });
};

exports.verifyKYC = async (kycId, verifierId) => {
  const kyc = await KycClient.findById(kycId);
  if (!kyc) throw new Error("KYC record not found");

  kyc.status = "VERIFIED";
  kyc.verifiedBy = verifierId;
  kyc.verifiedAt = new Date();

  return kyc.save();
};
