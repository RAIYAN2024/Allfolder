import { verifyAccessToken } from "@/utils/jwt";
import { Request, Response, NextFunction } from "express";
declare global {
  namespace Express {
    interface Request {
      user_id?: string;
    }
  }
}

export const AuthMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res
        .status(401)
        .json({ message: "Unauthorized", code: "TOKEN_INVALID" });
    }
    const decoded = verifyAccessToken(token) as {
      user_id: string;
    };
    req.user_id = decoded.user_id;
    next();
  } catch (error) {
    res.status(401).json({ message: "Unauthorized", code: "TOKEN_INVALID" });
  }
};
