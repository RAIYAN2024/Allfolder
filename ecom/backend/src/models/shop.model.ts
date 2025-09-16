import mongoose, { Schema, Document } from "mongoose";
import GenerateId from "@/utils/generateId";

export interface IShop extends Document {
  shopId: string;
  vendor: mongoose.Types.ObjectId; // Reference Vendor
  storeName: { en: string; bn: string };
  storeURL: string;
  description?: string;
  logo?: string;
  banner?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ShopSchema = new Schema<IShop>(
  {
    shopId: { type: String, unique: true },
    vendor: { type: Schema.Types.ObjectId, ref: "Vendor", required: true },
    storeName: {
      en: { type: String, required: true },
      bn: { type: String },
    },
    storeURL: { type: String, unique: true },
    description: { type: String },
    logo: { type: String, default: "" },
    banner: { type: String },
    isActive: { type: Boolean, default: true },
  },
  { versionKey: false, timestamps: true }
);

ShopSchema.pre("save", function (next) {
  const shopId = GenerateId(8, "number-lowercase");
  if (!this.shopId) {
    this.shopId = shopId;
  }
  if (!this.storeURL) {
    this.storeURL = `https://www.elight.com/shop/${shopId}`;
  }
  next();
});

export const Shop = mongoose.model<IShop>("Shop", ShopSchema);
