const express = require("express");
const userRouter = require("./Routes/userRoute");
const app = express();
require("dotenv").config;
require("./config/dvConfig");
const cors = require("cors");
const resetPassword = require("./Routes/resetPassword");

const port = process.env.PORT || 5000;
app.use(express.json());
app.use(cors());
app.use("/api/user", userRouter);
app.use(resetPassword)

app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});
