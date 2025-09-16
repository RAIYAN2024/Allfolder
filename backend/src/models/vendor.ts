import mongoose, { Schema, Document } from "mongoose";
import GenerateId from "@/utils/generateId";
import bcrypt from "bcrypt";
interface IStepStatus {
  email?: "pending" | "completed";
  address?: "pending" | "completed";
  idBank?: "pending" | "completed";
  product?: "pending" | "completed";
}
interface IBank extends Document {
  account_name: string;
  account_number: string;
  bank_name: string;
  routing_number: string;
  bank_branch: string;
}
interface IVendor extends Document {
  _id: string;
  vendor_id: string;
  store_id: string;
  vendor_type: "Individual" | "Business";
  vendor_name: string;
  store_name: { en: string; bn: string };
  email: string;
  mobile: string;
  password: string;
  isApproved: boolean;
  isBlock: boolean;
  blockReason: string;
  lastLogin: Date;
  refreshToken?: string;
  bank: IBank[];
  stepStatus?: IStepStatus;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const BankSchema = new Schema<IBank>(
  {
    account_name: String,
    account_number: String,
    bank_name: String,
    routing_number: String,
    bank_branch: String,
  },
  { versionKey: false, timestamps: true }
);
const VendorSchema = new Schema<IVendor>(
  {
    vendor_id: String,
    store_id: String,
    vendor_type: {
      type: String,
      enum: ["Individual", "Business"],
      default: "Individual",
    },
    vendor_name: String,
    store_name: { en: String, bn: String },
    email: String,
    mobile: String,
    password: String,
    isApproved: { type: Boolean, default: false },
    isBlock: { type: Boolean, default: false },
    blockReason: { type: String, default: "" },
    lastLogin: Date,
    refreshToken: String,
    bank: [BankSchema],
    stepStatus: {
      type: Map,
      of: {
        type: String,
        enum: ["pending", "completed"],
        default: "pending",
      },
      default: () => ({
        email: "pending",
        address: "pending",
        idBank: "pending",
        product: "pending",
      }),
    },
  },
  { versionKey: false, timestamps: true }
);

// Pre-save middleware for generating IDs and hashing password
VendorSchema.pre<IVendor>("save", async function (next) {
  // Auto-generate vendor_id if not present
  if (!this.vendor_id) {
    this.vendor_id = GenerateId(10, "uppercase"); // Customize length & type
  }

  // Auto-generate store_id if not present
  if (!this.store_id) {
    this.store_id = GenerateId(8, "number-lowercase");
  }

  // Hash password only if modified or new
  if (this.isModified("password")) {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  }

  next();
});

// Compare password method
VendorSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  return await bcrypt.compare(candidatePassword, this.password);
};

const Vendor = mongoose.model<IVendor>("Vendor", VendorSchema);
export default Vendor;
