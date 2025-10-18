import { model, Schema } from "mongoose";
import type { ICourse } from "./course.interface.js";

const courseSchema = new Schema<ICourse>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  duration: { type: Number, required: true },
  instructor: { type: String, required: true },
  category: { type: String, required: true },
  students: { type: String, required: true }, 
  lessions: { type: String, required: true },

})
//

export const CourseModel = model<ICourse>('Course', courseSchema);