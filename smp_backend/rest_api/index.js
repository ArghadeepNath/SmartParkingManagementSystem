const express = require('express');
const app = express();
const smartRouter = require('./router/smartrouter');
const cors = require("cors")
app.use(cors());
app.use(express.json());
app.use("/api/v1/smart",smartRouter);

module.exports = app;