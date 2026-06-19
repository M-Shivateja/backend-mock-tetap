const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const examRoutes =require("./routes/examRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const questionRoutes = require("./routes/questionRoutes");

const connectDB =
  require("./config/db");

dotenv.config();

connectDB();

const app = express();

app.use(cors());

app.use(express.json());
app.use("/api/exams", examRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/questions", questionRoutes);

app.get("/", (req, res) => {
  res.send("Server Working");
});
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Backend Running",
  });
});

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server Running On Port ${PORT}`
  );
});