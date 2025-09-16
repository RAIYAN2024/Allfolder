import vendorControllers from "@/controllers/vendorControllers";
import { VerifyAuth } from "@/middleware/auth-middleware";
import { LoginLimit } from "@/middleware/rate-limit";
import { Router } from "express";
import multer from "multer";
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "public/images");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});
const upload = multer({ storage: storage });
const router = Router();
router.post("/vendor/signup", vendorControllers.SignupVendor);
router.post("/vendor/login", LoginLimit, vendorControllers.LoginVendor);
router.post("/vendor/refresh-token", vendorControllers.RefreshToken);
router.get("/vendor/profile", VerifyAuth, vendorControllers.GetVendor);
router.post("/vendor/logout", vendorControllers.LogoutVendor);
router.put(
  "/vendor/store-builder",
  VerifyAuth,
  upload.single("storeURL"),
  vendorControllers.StoreBuilder
);

export default router;
