const mongoose = require("mongoose");

const EmployeeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    position: { type: String, required: true },
    department: { type: String, required: true },
    salary: { type: Number, default: 0 },
    email: { type: String, unique: true, sparse: true },
    phone: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Employee", EmployeeSchema);
