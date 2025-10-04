const express = require("express");
const connectDB = require("./db");
const dotenv = require("dotenv");

const app = express();
dotenv.config();
app.use(express.json());

connectDB();

app.listen(5000, () => {
  console.log("server is up");
});
