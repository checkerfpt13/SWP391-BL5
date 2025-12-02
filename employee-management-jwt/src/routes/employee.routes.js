const express = require("express");
const router = express.Router();
const controller = require("../controllers/employee.controller");
const auth = require("../middlewares/auth.middleware");

// Protect all employee routes
router.use(auth.protect);

router.get("/", controller.getEmployees);
router.post("/", controller.createEmployee);
router.get("/:id", controller.getEmployeeById);
router.put("/:id", controller.updateEmployee);
router.delete("/:id", controller.deleteEmployee);

module.exports = router;
