import { Request, Response } from "express";
import GenerateId from "@/utils/generateId";
import Vendor from "@/models/vendor";
import jwt from "jsonwebtoken";
function escapeRegex(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
async function Signup(req: Request, res: Response) {
  try {
    const { vendor_name, email, phone, password, store_name } = req.body;
    const vendor_id = GenerateId(10, "uppercase");
    const store_id = GenerateId(8, "number-lowercase");
    console.log(store_name);
    const existingVendor = await Vendor.findOne({ email });
    if (existingVendor) {
      return res.status(409).json({ message: "Account already exists" });
    }
    const existingStore = await Vendor.findOne({
      $or: [
        {
          "store_name.en": {
            $regex: new RegExp(`^${escapeRegex(store_name.en)}$`, "i"),
          },
        },
      ],
    });
    if (existingStore) {
      return res
        .status(409)
        .json({ success: false, message: "Store Name already exist" });
    }
    const vendor = new Vendor({
      vendor_id,
      store_id,
      vendor_name,
      email,
      phone,
      password,
      store_name: {
        en: store_name.en,
        bn: store_name.bn ? store_name.bn : store_name.en,
      },
    });
    await vendor.save();
    res
      .status(200)
      .json({ success: true, message: "account create successfull" });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}

async function Login(req: Request, res: Response) {
  try {
    const { username, password } = req.body;
    const vendor = await Vendor.findOne({
      $or: [{ email: username }, { phone: username }],
    });
    if (!vendor) {
      return res
        .status(404)
        .json({ success: false, message: "Account not found" });
    }
    if (vendor.isBlock) {
      return res
        .status(403)
        .json({ success: false, message: "Your account is blocked" });
    }
    const isPasswordValid = await vendor.comparePassword(password);
    if (!isPasswordValid) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid password" });
    }
    const token = jwt.sign(
      { user_id: vendor._id },
      process.env.JWT_SECRET as string,
      {
        expiresIn: "2h",
      }
    );
    vendor.lastLogin = new Date();
    await vendor.save();
    res.status(200).json({ message: "Login successful", success: true, token });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}
async function GetProfile(req: Request, res: Response) {
  try {
    const user_id = req.user_id;
    const user = await Vendor.findById(user_id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ user });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
}

export default { Signup, Login, GetProfile };
