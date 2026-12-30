import express from "express";
import {
  createEmployeeController,
  getAllEmployeesController,
  updateEmployeeController,
  deleteEmployeeController,
  getEmployeeProfile,
} from "../../controller/user/employees.controller.js";
import { getAdminStats } from "../../controller/user/stats.controller.js";
import { verifyToken, requireAdmin, requireSelfOrAdmin } from "../../middleware/auth.middleware.js";

const router = express.Router();

router.get("/stats", verifyToken, requireAdmin, getAdminStats);

router.post("/create", verifyToken, requireAdmin, createEmployeeController);
router.get("/get-all-emp", verifyToken, requireAdmin, getAllEmployeesController);
router.get("/get-emp-prf/:hrmsNo", verifyToken, requireSelfOrAdmin((req) => req.params.hrmsNo), getEmployeeProfile);
router.put("/upd-emp/:hrmsNo", verifyToken, requireSelfOrAdmin((req) => req.params.hrmsNo), updateEmployeeController);
router.delete("/del-emp/:hrmsNo", verifyToken, requireAdmin, deleteEmployeeController);

export default router;
