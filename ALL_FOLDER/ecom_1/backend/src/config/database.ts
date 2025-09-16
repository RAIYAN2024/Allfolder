import mongoose from "mongoose";

async function DBConnect() {
  try {
    await mongoose.connect(process.env.DB_URL as string);
    console.log("Database connected");
  } catch (error) {
    console.log("Error connecting to database");
    throw error;
  }
}

export default DBConnect;
