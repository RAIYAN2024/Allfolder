import Vendor from "@/models/vendor";
import { Request, Response } from "express";

async function Signup(req: Request, res: Response) {
  try {
    const { store_name, email, phone, password } = req.body;
    const vendor = new Vendor({
      store_name,
      email,
      phone,
      password,
    });
    await vendor.save();
    res
      .status(201)
      .json({ success: true, message: "Account create successfull" });
  } catch (error: any) {
    console.log(error.message);
  }
}

async function Login(req: Request, res: Response): Promise<any> {
  try {
    const { username, password } = req.body;
    const vendor = await Vendor.findOne({
      $or: [{ email: username }, { phone: username }],
    });
    if (!vendor) {
      return res
        .status(404)
        .json({ success: false, message: "not_found_account" });
    }
    const passwordMatch = await vendor.comparePassword(password);
    if (!passwordMatch) {
      return res.status(401).json({ success: false, message: "not_match" });
    }
    res
      .status(201)
      .json({ id: vendor._id, success: true, message: "Login successfull" });
  } catch (error: any) {}
}
async function GetVendor(req: Request, res: Response) {
  try {
    const vendor = await Vendor.find().select("-password");
    res.status(200).json({
      success: true,
      message: "Vendor details fetched successfully",
      data: vendor,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}
export default { Signup, Login, GetVendor };
