import mongoose from "mongoose";

async function DBConnect() {
  try {
    await mongoose.connect(process.env.DB_URL as string);
    // console.log("DB connected");
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
  return mongoose.connection;
}
export default DBConnect;
