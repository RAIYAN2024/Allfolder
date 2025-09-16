import mongoose, { Document, Schema } from "mongoose";
import bcrypt from "bcrypt";

export interface VendorDocument extends Document {
  store_name: {
    en: string;
    bn: string;
  };
  store_logo: string;
  vendor_name: string;
  email: string;
  phone: string;
  password: string;
  last_login?: Date;
  status: "online" | "offline";
  last_seen?: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const VendorSchema = new Schema<VendorDocument>(
  {
    store_name: {
      en: { type: String, default: "" },
      bn: { type: String, default: "" },
    },
    store_logo: { type: String },
    vendor_name: { type: String, default: "" },
    email: { type: String, unique: true },
    phone: { type: String, unique: true },
    password: { type: String },
    last_login: { type: Date },
    status: {
      type: String,
      enum: ["online", "offline"],
      default: "offline",
    },
    last_seen: { type: Date, default: null },
  },
  { timestamps: true, versionKey: false }
);

// Hash password before saving
VendorSchema.pre("save", async function (next) {
  const vendor = this as VendorDocument;

  if (!vendor.isModified("password")) return next();

  try {
    vendor.password = await bcrypt.hash(vendor.password, 10);
    next();
  } catch (error: any) {
    next(error);
  }
});

// Compare password method
VendorSchema.methods.comparePassword = function (candidatePassword: string) {
  return bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model<VendorDocument>("Vendor", VendorSchema);
