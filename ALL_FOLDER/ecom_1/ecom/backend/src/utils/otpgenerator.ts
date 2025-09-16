export function generateOTP(length = 6): string {
  if (length < 1) throw new Error("OTP length must be at least 1");

  const digits = "0123456789";
  let otp = "";
  for (let i = 0; i < length; i++) {
    const index = Math.floor(Math.random() * digits.length);
    otp += digits[index];
  }
  return otp;
}

export default generateOTP;
