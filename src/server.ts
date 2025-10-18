import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
import app from './app.js';

main().catch(err => console.log(err));

async function main() {
  await mongoose.connect(process.env.DARABASE_URL as string);
  const port = process.env.PORT;

  app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
  });
}
