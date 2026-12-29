// Express routes for /api/employees
const express = require("express");
const employeeController = require("../controllers/employeeController");
const { validateEmployeeBody } = require("../middleware/validateEmployee");

const router = express.Router();

router.get("/", employeeController.listEmployees);
router.get("/:id", employeeController.getEmployee);
router.post("/", validateEmployeeBody, employeeController.createEmployee);
router.put("/:id", validateEmployeeBody, employeeController.updateEmployee);
router.delete("/:id", employeeController.deleteEmployee);

module.exports = router;
