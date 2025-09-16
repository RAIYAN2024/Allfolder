// middleware/apiKey.ts
import { Request, Response, NextFunction } from "express";

const validKeys = process.env.API_KEYS?.split(",") || [];

export const validateApiKey = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const apiKey = req.headers["x-api-key"] as string;

  if (!apiKey || !validKeys.includes(apiKey)) {
    return res.status(403).json({ message: "Invalid or missing API key" });
  }

  next();
};
