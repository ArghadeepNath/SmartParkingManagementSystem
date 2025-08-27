const express=require("express");

const smartRouter = express.Router();

const smartControllers = require("./../controller/smartcontroller.js");

smartRouter.route("/")
.get(smartControllers.getinfo)
.delete(smartControllers.deleteinfo)


smartRouter.route("/createInfo")
.post(smartControllers.createinfo)

module.exports = smartRouter;