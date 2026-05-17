require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const { connectDB } = require("./config/db");

const screeningsRouter = require("./routes/screenings");
const appointmentsRouter = require("./routes/appointments");
const chatRouter = require("./routes/chat");
const adminRouter = require("./routes/admin");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true,
  })
);
app.use(morgan("dev"));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "DryEye AI API",
    version: "1.0.0",
    database: require("mongoose").connection.readyState === 1 ? "connected" : "disconnected",
  });
});

app.use("/api/screenings", screeningsRouter);
app.use("/api/appointments", appointmentsRouter);
app.use("/api/chat", chatRouter);
app.use("/api/admin", adminRouter);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

async function start() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`DryEye AI server running on http://localhost:${PORT}`);
  });
}

start();
