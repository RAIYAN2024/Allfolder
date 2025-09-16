import mongoose from "mongoose";
async function DBConnect() {
  try {
    await mongoose.connect(process.env.DB_PATH as string);
  } catch (error: any) {
    throw new Error("Database connection failed");
  }
}

export default DBConnect;
