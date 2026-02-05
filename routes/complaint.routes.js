import express from "express"
import complaintcontroller from "../controllers/complaint.controller.js"
import loggerMiddleware from "../middleware/logger.middleware.js";
import auth from "../middleware/auth.middleware.js";
const {getComplaints,postComplaints,putComplaints,deleteComplaints} = complaintcontroller;
const router = express.Router()

router.get("/",getComplaints);
router.post("/",postComplaints);
router.put("/:userid/:id",auth,putComplaints);
router.delete("/:userid/:id",auth,deleteComplaints);

export default router;