const express = require("express");
const cors = require("cors");

const employeeRoutes = require("./routes/employee.routes");
const authRoutes = require("./routes/auth.routes");
const errorHandler = require("./middlewares/error.middleware");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({ message: "Employee Management API is running" });
});

// Error handler
app.use(errorHandler);

module.exports = app;
