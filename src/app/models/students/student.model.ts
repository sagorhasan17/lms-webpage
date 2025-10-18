import { model, Schema } from "mongoose";
import type { IStudent } from "./student.interface.js";


const studentSchema = new Schema<IStudent>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String, required: true },
  gender: { type: String, required: true, enum: ["male", "female", "other"]},
  address: { type: String, required: true },
  role: { type: String, required: true, enum: ['student'], default: 'student' },
  dateOfBirth: { type: String, required: true },
  inActive: { type: Boolean, required: true, default: false }

})

export const StudentModel = model<IStudent>('Student', studentSchema);