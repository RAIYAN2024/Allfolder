import { Schema, model, Document } from "mongoose";
import bcrypt from "bcrypt";
interface IVendor extends Document {
  store_name: { en: string; bn: string };
  vendor_id: string;
  store_id: string;
  vendor_type: "Personal" | "Business";
  vendor_name: string;
  email: string;
  phone: string;
  password: string;
  isApproved: boolean;
  isBlock: boolean;
  blockReason: string;
  lastLogin: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const vendorSchema = new Schema<IVendor>(
  {
    store_name: {
      en: { type: String },
      bn: { type: String },
    },
    vendor_id: { type: String },
    store_id: { type: String },
    vendor_type: {
      type: String,
      enum: ["Personal", "Business"],
      default: "Personal",
    },
    vendor_name: { type: String },
    email: { type: String },
    phone: { type: String },
    password: { type: String },
    isApproved: { type: Boolean, default: false },
    isBlock: { type: Boolean, default: false },
    blockReason: { type: String },
    lastLogin: { type: Date, default: null },
  },
  { versionKey: false, timestamps: true }
);

// Hash password before saving
vendorSchema.pre<IVendor>("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }

  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(this.password, salt);
    this.password = hashedPassword;
    next();
  } catch (error: any) {
    next(error);
  }
});

// Method to compare passwords
vendorSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

export default model<IVendor>("Vendor", vendorSchema);
