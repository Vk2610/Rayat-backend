import express from "express";
import {
  getApplicationsByStatusController,
  getReportApplicationsController,
  patchApprovedAmountController,
} from "../../controller/user/welfareForm.controller.js";
import { verifyToken, requireAdmin } from "../../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", verifyToken, requireAdmin, getApplicationsByStatusController);
router.get("/reports", verifyToken, requireAdmin, getReportApplicationsController);
router.patch("/:id/approve-amount", verifyToken, requireAdmin, patchApprovedAmountController);

export default router;
