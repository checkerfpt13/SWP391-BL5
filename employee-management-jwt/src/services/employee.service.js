const Employee = require("../models/employee.model");

exports.getAll = () => {
  return Employee.find();
};

exports.create = (data) => {
  return Employee.create(data);
};

exports.getById = (id) => {
  return Employee.findById(id);
};

exports.update = (id, data) => {
  return Employee.findByIdAndUpdate(id, data, { new: true });
};

exports.remove = (id) => {
  return Employee.findByIdAndDelete(id);
};
