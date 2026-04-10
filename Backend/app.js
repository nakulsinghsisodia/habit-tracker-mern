require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/Habit_Tracker")
  .then(() => console.log("DB connected"))
  .catch((err) => console.log(err));

app.use("/api/auth", require("./routes/authRoutes.js"));
app.use("/api/habits", require("./routes/habitRoutes.js"));

app.get("/", (req, res) => {
  res.send("Api is working");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});