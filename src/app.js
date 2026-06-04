const express = require("express");
const morgan = require("morgan");

const taskRoutes = require("./routes/task.routes");

const app = express();

app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.json({
    ok: true,
    message: "API funcionando con Docker Compose"
  });
});

app.get("/health", (req, res) => {
  res.json({
    ok: true,
    status: "ok",
    timestamp: new Date().toISOString()
  });
});

app.use("/tasks", taskRoutes);

module.exports = app;