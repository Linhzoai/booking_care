const tempRouter = require("./temp");
const APIRouter = require("./api");
const initRouter = (app) => {
  app.use("/api/v1", APIRouter);
  app.use("/", tempRouter);
};

module.exports = initRouter;
