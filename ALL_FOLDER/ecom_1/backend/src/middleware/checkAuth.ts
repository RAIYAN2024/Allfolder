import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

declare global {
  namespace Express {
    interface Request {
      user_id?: string;
    }
  }
}

export const checkAuth = (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
      user_id: string;
    };
    req.user_id = decoded.user_id;
    next();
  } catch (error) {
    res.status(401).json({ message: "Unauthorized" });
  }
};
