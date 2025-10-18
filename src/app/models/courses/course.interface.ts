import type { Types } from 'mongoose';

export interface ICourse {
  title: string;
  description: string;
  duration: number;
  instructor: string;
  category: string;
  students: string; 
  lessions: string;
}
