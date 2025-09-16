import bannerControllers from "@/controllers/bannerControllers";
import { Router } from "express";
const router = Router();
router.get("/banner/slider", bannerControllers.GetBanner);
export default router;
