import crypto from "crypto";
export function generateOTP() {
  const buffer = crypto.randomBytes(3);
  const hex = buffer.toString("hex");
  const num = parseInt(hex, 16);
  const otp = num % 1000000;
  // Ensure 6 digits with leading zeros if necessary
  return otp.toString().padStart(6, "0");
}
export default generateOTP;
