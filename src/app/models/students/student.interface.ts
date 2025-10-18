import type { Types} from 'mongoose';
export interface IStudent {
  name: string;
  email: string;
  password: string;
  phone: string;
  gender: "male" | "female" | "other";
  address: string;
  role: 'student';
  dateOfBirth: string;
  inActive: boolean; 
}