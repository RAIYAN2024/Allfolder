import mongoose, { Schema, Document } from "mongoose";

export interface IOTP extends Document {
  email: string;
  otp_code: number;
  expiresAt: Date;
}

const OTPSchema: Schema<IOTP> = new Schema(
  {
    email: {
      type: String,
    },
    otp_code: {
      type: Number,
    },
    expiresAt: {
      type: Date,
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt
  }
);

export const OTP = mongoose.model<IOTP>("OTP", OTPSchema);
