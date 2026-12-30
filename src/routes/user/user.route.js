import express from "express";
import { submitWelfareForm, resubmitWelfareForm } from "../../controller/user/welfareForm.controller.js";
import { verifyToken } from "../../middleware/auth.middleware.js";
const router = express.Router();

router.post("/submit-welfare-form", verifyToken, submitWelfareForm);
router.put("/resubmit-welfare-form/:requestId", verifyToken, resubmitWelfareForm);

export default router;