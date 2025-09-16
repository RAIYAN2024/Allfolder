import { Router } from "express";
import vendorControllers from "@/controllers/vendorControllers";
import { checkAuth } from "@/middleware/checkAuth";
import { loginRateLimiter } from "@/middleware/rateLimiters";
const router = Router();
router.post("/vendor/signup", vendorControllers.Signup);
router.post("/vendor/login", loginRateLimiter, vendorControllers.Login);
router.get("/vendor/profile", checkAuth, vendorControllers.GetProfile);
export default router;
