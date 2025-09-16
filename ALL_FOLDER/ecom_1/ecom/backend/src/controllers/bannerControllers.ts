import Banner from "@/models/banner";
import { Request, Response } from "express";

async function GetBanner(req: Request, res: Response) {
  try {
    const banner = await Banner.find({});
    res.status(200).json({ success: true, banner });
  } catch (error: any | unknown) {}
}

export default { GetBanner };
