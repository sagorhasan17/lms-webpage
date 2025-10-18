import type { IStudent } from "./student.interface.js";
import { StudentModel } from "./student.model.js";


const createStudentService = async (payLoad: IStudent) => {
  const student = await StudentModel.create(payLoad);
  return student;
}
const getStudentService = async (payLoad: IStudent) => {
  const student = await StudentModel.find();
  return student;
}

export const StudentService = {
  createStudentService,
  getStudentService
}