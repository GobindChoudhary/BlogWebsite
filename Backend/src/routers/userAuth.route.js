import { Router } from "express";
import {
  userRegisterController,
  userLoginController,
  userLogoutController,
  meController,
} from "../controller/user.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
const router = Router();

router.post("/register", userRegisterController);
router.post("/login", userLoginController);
router.post("/logout", userLogoutController);
router.get("/me", authMiddleware, meController);

export default router;
