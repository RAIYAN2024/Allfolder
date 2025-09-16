import mongoose from "mongoose";
export const DBConnect = async () => {
  try {
    await mongoose.connect(process.env.DB_URL!);
  } catch (error: any | string) {}
};
