import mongoose from "mongoose";
async function DBConnect() {
  try {
    await mongoose.connect(process.env.DB_URL!!);
    // console.log("DB connected");
  } catch (err) {
    console.log(err);
  }
}

export default DBConnect;
