const bcrypt = require("bcryptjs");
const User = require("../models/user.model");

exports.findByEmail = (email) => {
  return User.findOne({ email });
};

exports.createUser = async ({ name, email, password, role }) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = new User({
    name,
    email,
    password: hashedPassword,
    role: role || "staff"
  });
  return user.save();
};
