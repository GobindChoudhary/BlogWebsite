import { Router } from "express";
import {
  createBlogController,
  updateBlogController,
  deleteBlogController,
} from "../controller/blog.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = Router();

router.post("/create", authMiddleware, createBlogController);
router.put("/update/:id", authMiddleware, updateBlogController);
router.delete("/delete/:id", authMiddleware, deleteBlogController);

export default router;
