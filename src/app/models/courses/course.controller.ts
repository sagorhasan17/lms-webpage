import type { Request, Response } from 'express';
import { CourseModel } from './course.model.js';

const CreateCourseController = async (req: Request, res: Response) => {
  try {
    const course = await CourseModel.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Course created successfully',
      data: course,
    });
  } catch (error) {
    console.log(error)
  }
};

export const CourseController = {
  CreateCourseController
}
