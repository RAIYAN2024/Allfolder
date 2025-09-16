import { Request, Response } from "express";
import { OTP } from "@/models/otp.model";
import { Vendor } from "@/models/vendor.model";
import { Shop } from "@/models/shop.model";
import generateOTP from "@/utils/ganerateOtp";
// import { sendEmail } from "@/services/mail";
import mongoose from "mongoose";
import { createAccessToken, createRefreshToken } from "@/utils/jwt";
import { sendEmail, sendSMS } from "@/services/brevo.service";
function normalizePhone(target: string) {
  // Remove spaces, dashes, or extra +
  let phone = target.replace(/\D/g, ""); // Keep only digits

  // Add Bangladesh country code if missing
  if (phone.startsWith("0")) phone = "88" + phone;

  if (!phone.startsWith("88")) phone = "88" + phone;

  return "+" + phone; // e.g., +8801725896648
}

async function SendOTP(req: Request, res: Response) {
  try {
    const { email } = req.body;
    const phone = normalizePhone(email);
    console.log(phone);
    const existingVendor = await Vendor.findOne({ email });
    if (existingVendor) {
      return res
        .status(409)
        .json({ success: false, code: "ACCOUNT_ALREADY_EXISTS" });
    }
    await OTP.deleteMany({ email });
    const code = generateOTP();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); //10 minutes
    await OTP.create({
      email,
      otp_code: code,
      expiresAt,
    });
    // await sendEmail(email, code);
    await sendSMS(phone, code);
    // await sendEmail({
    //   to: email,
    //   subject: "One Time Password",
    //   html: `
    //   <div style="font-family: Arial, sans-serif; font-size: 16px; line-height: 1.5;">
    //     <p><strong>Your OTP is:</strong></p>
    //     <p style="font-size: 24px; font-weight: bold; color: #2d3748;">${code}</p>
    //     <p style="color: #555;">Do not share this code with anyone.</p>
    //     <p style="color: #555;">This OTP will expire in <strong>10 minutes</strong>.</p>
    //   </div>
    // `,
    // });
    res.status(201).json({ success: true, code: "OTP_SENT" });
  } catch (error: any) {}
}
async function VerifyOTP(req: Request, res: Response) {
  try {
    const { email, otp_code } = req.body;
    const otp = await OTP.findOne({ email });
    if (!otp) {
      return res.status(400).json({ success: false, code: "OTP_NOT_FOUND" });
    }
    if (otp.otp_code !== otp_code) {
      return res.status(400).json({ success: false, code: "OTP_NOT_MATCH" });
    }
    if (otp.expiresAt < new Date()) {
      return res.status(400).json({ success: false, code: "OTP_EXPIRED" });
    }
    res.status(200).json({ success: true, code: "OTP_VERIFIED" });
  } catch (error: any) {}
}
async function Signup(req: Request, res: Response) {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const { name, email, password, phone, storeName } = req.body;
    // const existingVendor = await Vendor.findOne({
    //   $or: [{ email }, { phone }],
    // });
    // if (existingVendor) {
    //   return res
    //     .status(409)
    //     .json({ success: false, code: "ACCOUNT_ALREADY_EXISTS" });
    // }
    const existingEmail = await Vendor.findOne({ email });
    if (existingEmail) {
      return res
        .status(409)
        .json({ success: false, code: "EMAIL_ALREADY_EXISTS" });
    }
    const existingPhone = await Vendor.findOne({ phone });
    if (existingPhone) {
      return res
        .status(409)
        .json({ success: false, code: "PHONE_ALREADY_EXISTS" });
    }
    const existingStore = await Shop.findOne({
      "storeName.en": new RegExp(
        `^${storeName.en.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&")}$`,
        "i"
      ),
    });
    if (existingStore) {
      return res
        .status(409)
        .json({ success: false, code: "STORE_ALREADY_EXISTS" });
    }
    const newVendor = await Vendor.create(
      [
        {
          name,
          email,
          password,
          phone,
        },
      ],
      { session }
    );

    // 2️⃣ Create shop linked to vendor
    const newShop = await Shop.create(
      [
        {
          vendor: newVendor[0]._id,
          storeName: {
            en: storeName.en,
            bn: storeName.bn || storeName.en,
          },
        },
      ],
      { session }
    );
    const accessToken = createAccessToken(newVendor[0]._id as string);
    const refreshToken = createRefreshToken(newVendor[0]._id as string);
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: "/",
    });

    await Vendor.updateOne(
      { _id: newVendor[0]._id },
      { shop: newShop[0]._id, refreshToken },
      { session }
    );
    await session.commitTransaction();
    session.endSession();

    res
      .status(201)
      .json({ success: true, code: "VENDOR_CREATED", accessToken });
  } catch (error: any) {
    await session.abortTransaction();
    session.endSession();
    console.log(error.message);
  }
}
async function Login(req: Request, res: Response) {
  try {
    const { username, password } = req.body;
    const vendor = await Vendor.findOne({
      $or: [{ email: username }, { phone: username }],
    });
    if (!vendor) {
      return res.status(400).json({ success: false, code: "VENDOR_NOT_FOUND" });
    }
    const isPasswordValid = await vendor.isPasswordMatched(password);
    if (!isPasswordValid) {
      return res.status(400).json({ success: false, code: "INVALID_PASSWORD" });
    }
    const accessToken = createAccessToken(vendor._id as string);
    const refreshToken = createRefreshToken(vendor._id as string);
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // only true on https
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax", // ✅ lax works on localhost
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      path: "/", // important
    });

    await Vendor.updateOne({ _id: vendor._id }, { refreshToken });
    res
      .status(200)
      .json({ success: true, code: "VENDOR_LOGGED_IN", accessToken });
  } catch (error: any) {}
}

async function Logout(req: Request, res: Response) {
  try {
    const { refreshToken } = req.cookies;
    if (!refreshToken) {
      return res.status(400).json({ success: false, code: "NO_REFRESH_TOKEN" });
    }
    await Vendor.updateOne({ refreshToken }, { refreshToken: "" });
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      path: "/",
    });

    res.status(200).json({ success: true, code: "VENDOR_LOGGED_OUT" });
  } catch (error: any) {}
}

async function RefreshToken(req: Request, res: Response) {
  const { refreshToken } = req.cookies;
  const vendor = await Vendor.findOne({ refreshToken });
  if (!vendor) {
    return res.status(401).json({
      message: "Invalid refresh token",
      code: "INVALID_REFRESH_TOKEN",
    });
  }
  console.log("Refresh");
  const accessToken = createAccessToken(vendor._id as string);
  const newRefreshToken = createRefreshToken(vendor._id as string);
  res.cookie("refreshToken", newRefreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/",
  });
  await Vendor.updateOne(
    { _id: vendor._id },
    { refreshToken: newRefreshToken }
  );
  res.status(200).json({
    message: "Access token refreshed",
    code: "ACCESS_TOKEN_REFRESHED",
    accessToken,
  });
}

async function GetVendor(req: Request, res: Response) {
  try {
    const id = req.user_id;
    const vendor = await Vendor.findById(id)
      .select("-password -refreshToken -_id -shop -vendor")
      .populate("shop")
      .select("-_id -vendor");
    if (!vendor) {
      return res.status(400).json({ success: false, code: "VENDOR_NOT_FOUND" });
    }
    res.status(200).json({ success: true, code: "VENDOR_FOUND", user: vendor });
  } catch (error: any) {}
}
export default {
  SendOTP,
  VerifyOTP,
  Signup,
  Login,
  Logout,
  RefreshToken,
  GetVendor,
};
