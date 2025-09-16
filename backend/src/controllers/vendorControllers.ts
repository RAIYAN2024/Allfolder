import { OTP } from "@/models/opt";
import Vendor from "@/models/vendor";
import {
  createAccessToken,
  createRefreshToken,
  verifyRefreshToken,
} from "@/utils/jwt";
import generateOTP from "@/utils/otpgenerate";
import { sendEmail } from "@/utils/sendMail";
import { Request, Response } from "express";
import Jwt from "jsonwebtoken";
async function SendOTP(req: Request, res: Response): Promise<any> {
  try {
    const { email } = req.body;
    const existingAccount = await Vendor.findOne({ email });
    if (existingAccount) {
      return res.status(409).json({
        success: false,
        message: "The user account already exists",
        messageKey: "account_exist",
      });
    }
    const code = generateOTP();
    await OTP.deleteMany({ email });
    await OTP.create({
      email,
      code,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000),
    });
    await sendEmail({
      to: email,
      subject: "One Time Password",
      html: `
      <div style="font-family: Arial, sans-serif; font-size: 16px; line-height: 1.5;">
        <p><strong>Your OTP is:</strong></p>
        <p style="font-size: 24px; font-weight: bold; color: #2d3748;">${code}</p>
        <p style="color: #555;">Do not share this code with anyone.</p>
        <p style="color: #555;">This OTP will expire in <strong>10 minutes</strong>.</p>
      </div>
    `,
    });
    res.status(201).json({
      success: true,
      message: "OTP send successfull",
      messageKey: "OTP_send",
    });
  } catch (error: any | string) {}
}

export async function VerifyOTP(req: Request, res: Response): Promise<any> {
  try {
    const { email, code } = req.body;

    // if (!email || !code) {
    //   return res.status(400).json({
    //     success: false,
    //     message: "Email and code are required",
    //     messageKey: "missing_fields",
    //   });
    // }

    // Find OTP by email
    const otpRecord = await OTP.findOne({ email });

    if (!otpRecord) {
      return res.status(404).json({
        success: false,
        message: "OTP not found for this email",
        messageKey: "otp_not_found",
      });
    }

    // Check if OTP matches
    if (otpRecord.code !== Number(code)) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP code",
        messageKey: "invalid_otp",
      });
    }

    // Check if expired
    if (otpRecord.expiresAt < new Date()) {
      await OTP.deleteMany({ email });
      return res.status(410).json({
        success: false,
        message: "OTP has expired",
        messageKey: "otp_expired",
      });
    }

    // Optional: delete OTP after verification
    await OTP.deleteMany({ email });

    return res.status(200).json({
      success: true,
      message: "OTP verified successfully",
      messageKey: "otp_verified",
    });
  } catch (error: any) {}
}

async function Signup(req: Request, res: Response) {
  try {
    const { email, mobile, password, store_name, vendor_name } = req.body;
    const existingAccount = await Vendor.findOne({
      $or: [{ email }, { mobile }],
    });
    if (existingAccount) {
      return res.status(409).json({
        success: false,
        message: "The user account already exists",
        messageKey: "account_exist",
      });
    }

    const existingStore = await Vendor.findOne({
      "store_name.en": new RegExp(
        `^${store_name.en.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&")}$`,
        "i"
      ),
    });

    if (existingStore) {
      return res.status(409).json({
        success: false,
        message: "The store already exists",
        messageKey: "store_exist",
      });
    }

    const vendor = await Vendor.create({
      email,
      mobile,
      password,
      store_name: {
        en: store_name.en,
        bn: store_name.bn || store_name.en,
      },
      vendor_name,
      stepStatus: {
        email: "completed",
        address: "pending",
        idBank: "pending",
        product: "pending",
      },
    });
    const accessToken = createAccessToken(vendor._id);
    const refreshToken = createAccessToken(vendor._id);
    vendor.refreshToken = refreshToken;
    await vendor.save();
    res
      .cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
        path: "/",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .status(200)
      .json({ success: true, accessToken });
  } catch (error) {}
}

async function Login(req: Request, res: Response): Promise<any> {
  try {
    const { username, password } = req.body;
    const vendor = await Vendor.findOne({
      $or: [{ email: username }, { mobile: username }],
    });
    if (!vendor) {
      return res.status(404).json({
        success: false,
        message: "Account not found",
        messageKey: "account_not_found",
      });
    }
    if (vendor.isBlock) {
      return res.status(403).json({
        success: false,
        message: "Your account is blocked",
        messageKey: "account_block",
      });
    }
    const passMatch = await vendor.comparePassword(password);
    if (!passMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid Password",
        messageKey: "invalid_pass",
      });
    }

    const accessToken = createAccessToken(vendor._id);
    const refreshToken = createRefreshToken(vendor._id);
    vendor.refreshToken = refreshToken;
    vendor.lastLogin = new Date();
    await vendor.save();
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.status(200).json({ success: true, accessToken });
  } catch (error) {
    console.log(error);
  }
}

async function Refresh(req: Request, res: Response): Promise<any> {
  try {
    const token = req.cookies.refreshToken;
    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: "Missing refresh token" });
    }
    const payload = verifyRefreshToken(token) as any;
    const accessToken = createAccessToken(payload.user_id);
    console.log("Refresh");
    return res.status(200).json({ success: true, message: "ok", accessToken });
  } catch (error: any) {
    console.error("Refresh token verification failed:", error.message);
    return res
      .status(401)
      .json({ success: false, message: "Invalid refresh token" });
  }
}

async function Logout(req: Request, res: Response) {
  try {
    // const token = req.cookies.refreshToken;
    // const payload = verifyRefreshToken(token) as any;
    // await Vendor.findByIdAndUpdate(payload.user_id, {
    //   refreshToken: null,
    // });
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "none",
      path: "/api/vendor/refresh",
    });
    res.status(200).json({ success: true });
  } catch (error) {}
}

async function Profile(req: Request, res: Response) {
  try {
    const user_id = req.user_id;
    const vendor = await Vendor.findById(user_id).select(
      "-password -refreshToken"
    );
    res.status(200).json({ success: true, user: vendor });
  } catch (error) {}
}

export default {
  SendOTP,
  VerifyOTP,
  Signup,
  Login,
  Refresh,
  Logout,
  Profile,
};
