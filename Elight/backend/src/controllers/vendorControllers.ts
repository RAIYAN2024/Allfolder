import { Vendor } from "@/models/vendor";
import { createAccessToken, createRefreshToken } from "@/utils/jwt";
import { trackVendorLogin } from "@/utils/LoginTracker";
import { Request, Response } from "express";

async function SignupVendor(req: Request, res: Response) {
  try {
    const { name, email, password, phone, storeName } = req.body;
    const vendor = new Vendor({
      name,
      email,
      password,
      phone,
      storeName: {
        en: storeName.en,
        bn: storeName.bn || storeName.en,
      },
    });
    const accessToken = createAccessToken(vendor._id as string);
    const refreshToken = createRefreshToken(vendor._id as string);
    vendor.refreshToken = refreshToken;
    await vendor.save();
    res
      .status(201)
      .json({ message: "Vendor created successfully", accessToken });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}

async function LoginVendor(req: Request, res: Response) {
  try {
    const { username, password } = req.body;
    const vendor = await Vendor.findOne({
      $or: [{ email: username }, { phone: username }],
    });

    if (!vendor) {
      return res.status(404).json({
        success: false,
        message: "Vendor not found",
        code: "ACCOUNT_NOT_FOUND",
      });
    }
    const isPasswordMatched = await vendor.isPasswordMatched(password);
    if (!isPasswordMatched) {
      return res.status(401).json({
        success: false,
        message: "Invalid password",
        code: "INVALID_PASSWORD",
      });
    }
    if (vendor.isBlocked) {
      return res.status(401).json({
        success: false,
        message: "Vendor is blocked",
        code: "VENDOR_BLOCKED",
      });
    }
    const accessToken = createAccessToken(vendor._id as string);
    const refreshToken = createRefreshToken(vendor._id as string);
    // console.log("Refresh", refreshToken);

    vendor.refreshToken = refreshToken;
    await vendor.save();
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      path: "/",
    });

    res.status(200).json({
      success: true,
      message: "Login Success",
      code: "LOGIN_SUCCESS",
      accessToken,
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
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
  res.status(200).json({
    message: "Access token refreshed",
    code: "ACCESS_TOKEN_REFRESHED",
    accessToken,
  });
}

async function LogoutVendor(req: Request, res: Response) {
  try {
    const { refreshToken } = req.cookies;
    const vendor = await Vendor.findOne({ refreshToken });
    if (!vendor) {
      return res.status(401).json({
        success: false,
        message: "Invalid refresh token",
        code: "INVALID_REFRESH_TOKEN",
      });
    }
    vendor.refreshToken = "";
    await vendor.save();
    res.clearCookie("refreshToken", { path: "/" });
    res.clearCookie("accessToken", { path: "/" });
    res.status(200).json({
      success: true,
      message: "Logout Success",
      code: "LOGOUT_SUCCESS",
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}

async function GetVendor(req: Request, res: Response) {
  try {
    const id = req.user_id;
    const vendor = await Vendor.findById(id).select("-password");
    if (!vendor) {
      return res
        .status(404)
        .json({ message: "Vendor not found", code: "ACCOUNT_NOT_FOUND" });
    }
    res.status(200).json({ success: true, user: vendor });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}

async function StoreBuilder(req: Request, res: Response): Promise<any> {
  try {
    const vendor = await Vendor.findOneAndUpdate(
      { _id: req.user_id },
      {
        $set: {
          storeName: {
            en: req.body.storeName.en,
            bn: req.body.storeName.bn || req.body.storeName.en,
          },
        },
      }
    );
    if (!vendor) {
      return res.status(404).json({
        success: false,
        message: "Vendor not found",
        code: "ACCOUNT_NOT_FOUND",
      });
    }
    res.status(200).json({ success: true, message: "Store name updated" });
  } catch (error) {}
}
export default {
  SignupVendor,
  LoginVendor,
  RefreshToken,
  LogoutVendor,
  GetVendor,
  StoreBuilder,
};
