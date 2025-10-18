import type { Request, Response } from 'express';
import { StudentService } from './student.services.js';

const CreateStudentController = async (req: Request, res: Response) => {
  try {
    const student = await StudentService.createStudentService(req.body);
    res.status(201).json({
      success: true,
      message: 'Student created successfully',
      data: student,
    });
  } catch (error) {
    console.log(error);
  }
};
const getStudentController = async (req: Request, res: Response) => {
  try {
    const student = await StudentService.getStudentService();
    res.status(201).json({
      success: true,
      message: 'Student created successfully',
      data: student,
    });
  } catch (error) {
    console.log(error);
  }
};
export const StudentController = {
  CreateStudentController,
  getStudentController
}