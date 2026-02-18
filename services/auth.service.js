const bcrypt = require("bcrypt");
const User = require("../models/User.js");
const { generateAccessToken, generateRefreshToken } = require("../utils/jwt.js");

exports.login = async (email, password) => {
  const user = await User.findOne({ email }).populate("role");
  if (!user) throw new Error("Invalid credentials");

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) throw new Error("Invalid credentials");

  return {
    accessToken: generateAccessToken(user),
    refreshToken: generateRefreshToken(user),
    user
  };
}; 
