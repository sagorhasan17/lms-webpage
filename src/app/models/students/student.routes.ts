
import express from 'express';
import { StudentController } from './student.controlller.js';
const router = express.Router();

router.post('/create-students', StudentController.CreateStudentController);
router.get('/', StudentController.getStudentController);

export const StudentRoutes = router;