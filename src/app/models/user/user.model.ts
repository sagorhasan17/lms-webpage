import { model, Schema } from "mongoose";
import type { IUser } from "./user.interface.js";


const createUserModel = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, required: true, enum: ['student', 'Mentor', 'admin'] },
  phone: { type: String, required: true },
  gender: { type: String, required: true, enum: ["male", "female", "other"] },
  address: { type: String, required: true },
  dateOfBirth: { type: String, required: true },
  inActive: { type: Boolean, required: true, default: false },
})

export const UserModel = model<IUser>("User", createUserModel);