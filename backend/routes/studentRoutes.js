import express from "express";
import { addstudent , getStudents ,getStudentByIdOrName} from "../controllers/studentController.js";


import {registerUser} from "../controllers/authController.js"
const router = express.Router();

router.post("/add-student", addstudent);
router.get("/getStudents", getStudents);
// router.get("/getStudentById/:id", getStudentById);
router.get('/search', getStudentByIdOrName);

router.post("/register", registerUser);

export default router;