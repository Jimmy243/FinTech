const { createRole, getRoles } = require("../services/role.service.js");

exports.createRoleController = async (req, res) => {
  try {
    const role = await createRole(req.body);
    res.status(201).json(role);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getRolesController = async (req, res) => {
  const roles = await getRoles();
  res.json(roles);
};
