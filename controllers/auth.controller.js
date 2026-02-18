const { login } = require("../services/auth.service.js");

exports.loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    const data = await login(email, password);
    res.json(data);
  } catch (err) {
    res.status(401).json({ message: err.message });
  }
};
 