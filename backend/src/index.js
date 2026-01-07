const express = require("express");
const initRouter = require("./router/index");
require("dotenv").config();
const path = require("path");
const ViewEngine = require("./config/viewEngine");
const connection = require("./config/database");
const methodOverride = require("method-override");

const app = express();

const port = process.env.PORT || 8080;
const localhost = process.env.LOCALHOST || "localhost";

//khai báo middleware
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use(express.json({ limit: "50mb" }));
app.use(methodOverride("_method"));

//khai báo viewEngine
ViewEngine(app);

connection();

//khai báo static
app.use(express.static(path.join(__dirname, "public")));

initRouter(app);
app.listen(port, localhost, () => {
  console.log(`Example app listening on http://${localhost}:${port}`);
});
