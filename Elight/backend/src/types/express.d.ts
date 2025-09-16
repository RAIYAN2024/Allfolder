// types/express.d.ts
import { Request } from "express";

declare global {
  namespace Express {
    interface Request {
      clientIp?: string;
      userAgent?: string;
    }
  }
}

export interface EnhancedRequest extends Request {
  clientIp: string;
  userAgent: string;
}
