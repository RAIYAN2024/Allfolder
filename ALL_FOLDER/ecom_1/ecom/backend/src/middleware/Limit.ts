// middleware/rateLimiters.ts
import rateLimit from "express-rate-limit";
export const loginRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 60 minutes
  max: 10, // limit each IP to 5 requests per windowMs
  message: {
    status: 429,
    success: false,
    message: "Too many login attempts. Please try again after 60 minutes.",
    messageKey: "login_too_attempts",
  },
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});
