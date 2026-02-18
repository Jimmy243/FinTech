const express = require("express");
const morgan = require("morgan");
const cors = require("cors");

// Routes
const branchRoutes = require("../routes/branch.routes");
const roleRoutes = require("../routes/role.routes");
const authRoutes = require("../routes/auth.routes");
const userRoutes = require("../routes/user.routes");
const clientRoutes = require("../routes/client.routes");
const loanProductRoutes = require("../routes/loanProduct.routes");
const loanRoutes = require("../routes/loan.routes");
const repaymentRoutes = require("../routes/repayment.routes");
const reportsRoutes = require("../routes/reports.routes");

const app = express();

// Middlewares
app.use(morgan("dev"));
app.use(
  cors({
    origin: process.env.FRONTEND_APP,
    credentials: true,
  })
);
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/branches", branchRoutes);
app.use("/api/roles", roleRoutes);
app.use("/api/users", userRoutes);
app.use("/api/clients", clientRoutes);
app.use("/api/loanproducts", loanProductRoutes);
app.use("/api/loans", loanRoutes);
app.use("/api/repayments", repaymentRoutes);
app.use("/api/reports", reportsRoutes);

module.exports = app;
