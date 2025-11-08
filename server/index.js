const express = require("express");
const app = express();
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

//連結到 mongodb
mongoose
  .connect("mongodb://localhost:27017/mernDB")
  .then(() => {
    console.log("連結到 mongodb...");
  })
  .catch((e) => {
    console.log(e);
  });

//middleLewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//port 8080
app.listen(8080, () => {
  console.log("後端伺服器聆聽在port 8080...");
});
