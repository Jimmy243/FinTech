const { createUser, getUsers } = require("../services/user.service.js");

exports.createUserController = async (req, res) => {
  try {
    const user = await createUser(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getUsersController = async (req, res) => {
  const users = await getUsers();
  res.json(users);
};
 