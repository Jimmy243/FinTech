const app = require("./config/app");
const fintechDB = require("./config/db");
require("dotenv").config();

const PORT = process.env.PORT || 9000;

const startServer = async () => {
  await fintechDB(); // wait until MongoDB is connected
  app.listen(PORT, () => {
    console.log(`The Microfinance Server is running on port ${PORT}`);
  });
};

startServer();
