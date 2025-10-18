export interface IUser {
  name: string;
  email: string;
  password: string;
  role: 'student' | 'Mentor' | 'admin';
  phone: string;
  gender: "male" | "female" | "other";
  address: string;
  dateOfBirth: string;
  inActive: boolean;
}