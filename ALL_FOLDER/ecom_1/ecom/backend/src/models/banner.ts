import mongoose, { Schema, Document } from "mongoose";
interface IBanner extends Document {
  title: string;
  image: string;
  link: string;
}

const BannerSchema = new Schema<IBanner>({
  title: { type: String },
  image: { type: String },
  link: { type: String },
});

const Banner = mongoose.model<IBanner>("Banner", BannerSchema);
export default Banner;
