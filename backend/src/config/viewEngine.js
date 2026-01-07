const path = require("path");
const helper = require("../helper/helper_fuction");
const { engine } = require("express-handlebars");

const ViewEngine = (app) => {
  app.set("view engine", "hbs");
  app.set("views", path.join(__dirname, "../resources/views"));

  app.engine(
    "hbs",
    engine({
      extname: "hbs",
      helpers: helper,
    })
  );
};
module.exports = ViewEngine;
