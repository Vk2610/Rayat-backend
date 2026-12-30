import express from "express";
import { getForms, getFormsOfUser, getUsersController, updateFormApprovalAmt, updateFormStatus, getApprovedUnpaidForms, getFormDetail, deleteFormController } from "../../controller/user/welfareForm.controller.js";
import { getWelfareDocs } from "../../controller/user/welfareDocs.controller.js";
import { verifyToken, requireAdmin, requireSelfOrAdmin } from "../../middleware/auth.middleware.js";
import { getAdminDashboardData } from "../../controller/admin/adminDashboard.controller.js";
import { approveFundDisbursement, getFundDisbursementUsers, getUsersByFundStatus, getDisbursementHistory } from "../../controller/admin/adminFunds.controller.js";

const route = express.Router();

route.get("/dashboard", verifyToken, requireAdmin, getAdminDashboardData);
route.patch('/update-form-status', verifyToken, requireAdmin, updateFormStatus);
route.patch('/update-appr-amt', verifyToken, requireAdmin, updateFormApprovalAmt);
route.get('/get-all-forms', verifyToken, requireAdmin, getForms);
route.get('/get-user-forms', verifyToken, requireSelfOrAdmin((req) => req.query.hrmsNo), getFormsOfUser);
route.get('/get-users', verifyToken, requireAdmin, getUsersController);
route.get('/get-docs', verifyToken, getWelfareDocs);
route.get("/funds-users", verifyToken, requireAdmin, getUsersByFundStatus);
route.get("/fund-disbursement-users", verifyToken, requireAdmin, getFundDisbursementUsers);
route.post("/approve-fund-disbursement", verifyToken, requireAdmin, approveFundDisbursement);
route.get("/disbursement-history", verifyToken, requireAdmin, getDisbursementHistory);
route.get('/approved-unpaid-forms', verifyToken, requireAdmin, getApprovedUnpaidForms);
route.get('/get-form-detail', verifyToken, requireAdmin, getFormDetail);
route.delete('/delete-form/:requestId', verifyToken, requireAdmin, deleteFormController);

export default route;
