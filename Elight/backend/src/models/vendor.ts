import mongoose, { Schema, Document } from "mongoose";
import GenerateId from "@/utils/generate-id";
import bcrypt from "bcrypt";
export interface LoginActivity {
  ip: string;
  browser: string;
  os: string;
  device: string;
  location: string;
  date: Date;
}

export interface IVendor extends Document {
  name: string;
  email: string;
  password: string;
  phone: string;
  vendorType: "Individual" | "Business";
  storeName: { en: string; bn: string };
  storeURL: string;
  vendorId: string;
  shopId: string;
  refreshToken: string;
  isApproved: boolean;
  isBlocked: boolean;
  createdAt: Date;
  updatedAt: Date;
  loginHistory: LoginActivity[];
  isPasswordMatched: (enteredPassword: string) => Promise<boolean>;
}
const LoginActivitySchema = new Schema<LoginActivity>(
  {
    ip: String,
    browser: String,
    os: String,
    device: String,
    location: String,
    date: { type: Date, default: Date.now },
  },
  { _id: false }
);
const VendorSchema = new Schema<IVendor>(
  {
    name: { type: String },
    email: { type: String },
    password: { type: String },
    phone: { type: String },
    vendorType: {
      type: String,
      enum: ["Individual", "Business"],
      default: "Individual",
    },
    storeName: {
      en: { type: String },
      bn: { type: String },
    },
    storeURL: { type: String },
    vendorId: { type: String },
    shopId: { type: String },
    refreshToken: { type: String },
    isApproved: { type: Boolean, default: false },
    isBlocked: { type: Boolean, default: false },
    loginHistory: [LoginActivitySchema],
  },
  { versionKey: false, timestamps: true }
);

VendorSchema.pre("save", async function (next) {
  // Auto-generate vendorID if not present
  if (!this.vendorId) {
    this.vendorId = GenerateId(10, "uppercase"); // Customize length & type
  }
  // Auto-generate shopID if not present
  if (!this.shopId) {
    this.shopId = GenerateId(8, "number-lowercase");
  }
  // Hash password only if modified or new
  if (this.isModified("password")) {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  }
  next();
});
VendorSchema.methods.isPasswordMatched = async function (
  enteredPassword: string
) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export const Vendor = mongoose.model<IVendor>("Vendor", VendorSchema);
