import vendorControllers from "@/controllers/vendorControllers";
import { Router } from "express";
import { loginRateLimiter } from "@/middleware/loginLimit";
import { validateApiKey } from "@/middleware/api-key";
const router = Router();
router.post("/vendor/signup", vendorControllers.Signup);
router.post("/vendor/login", loginRateLimiter, vendorControllers.Login);
router.get("/vendor", validateApiKey, vendorControllers.GetVendor);
export default router;
