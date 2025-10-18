import express, { type Application } from 'express';
import dotenv from 'dotenv';
import { StudentRoutes } from './app/models/students/student.routes.js';
import { CourseRoutes } from './app/models/courses/course.routes.js';
dotenv.config();
const app: Application = express();
app.use(express.json());

app.use('/api/courses/', CourseRoutes);
app.use('/api/students/', StudentRoutes);

app.get('/', (req, res) => {
  res.send('Server is Properly Running...!');
});

export default app;
