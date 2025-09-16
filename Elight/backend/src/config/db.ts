import mongoose from "mongoose";
async function DBConnect() {
  try {
    await mongoose.connect(process.env.DB_URL as string);
  } catch (error) {
    console.log(error);
  }
}
export default DBConnect;
