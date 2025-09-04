const mongoose = require("mongoose");
mongoose.set("strictQuery", false);
const connectDB ="mongodb+srv://manishkumar:fezrCsShh5Eo4aNF@manish.03a31sc.mongodb.net/LoginLogout"
mongoose
  .connect(connectDB)
  .then(() => console.log("Connection successfully"))
  .catch((e) => console.log(e));
