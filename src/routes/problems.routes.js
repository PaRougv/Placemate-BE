import express from "express";
import { getQuestions , addQuestion , toggleSolved} from "../controller/problem.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/authadmin.middleware.js";

const router = express.Router();

router.post('/addQuestions' , isAdmin ,  addQuestion);
router.get('/getQuestions' , getQuestions);
router.post('/toggleSolved', authMiddleware ,  toggleSolved)

export default router;

