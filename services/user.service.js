const bcrypt = require("bcrypt");
const User = require("../models/User.js");

exports.createUser = async (data) => {
  const hashedPassword = await bcrypt.hash(data.passwordHash, 10);

  return User.create({
    username: data.username,
    email: data.email,
    passwordHash: hashedPassword,
    role: data.role,
    branch: data.branch
  });
};
 
exports.getUsers = async () => {
  return User.find().populate("role branch");
};
