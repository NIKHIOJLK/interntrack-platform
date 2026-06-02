const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const internshipRecordRoutes =
require("./routes/internshipRecordRoutes");

const hackathonRoutes =
require("./routes/hackathonRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use(
  "/api/internship-records",
  internshipRecordRoutes
);

app.use(
  "/api/hackathons",
  hackathonRoutes
);

app.get("/", (req, res) => {
  res.send("Internship Management Platform API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});