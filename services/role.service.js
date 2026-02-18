const Role = require("../models/Role.js");

exports.createRole = async (data) => {
  const role = await Role.create(data);
  return role;
};

exports.getRoles = async () => {
  return Role.find();
};
