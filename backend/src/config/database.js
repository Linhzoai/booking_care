const { Sequelize } = require("sequelize");
const connection = async () => {
  console.log("username: ", process.env.DB_USERNAME);
  console.log("password: ", process.env.DB_PASSWORD);
  console.log("host: ", process.env.DB_HOST);
  console.log("port: ", process.env.DB_PORT);
  console.log("name: ", process.env.DB_NAME);
  const sequelize = new Sequelize({
    database: process.env.DB_NAME,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    timezone: "+07:00",
    logging: false,
    dialect: "mysql",
  });
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.log("Connection failed: ", error);
  }
};
module.exports = connection;
