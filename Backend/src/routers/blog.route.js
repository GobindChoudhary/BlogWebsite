import { Router } from "express";
import {
  createBlogController,
  updateBlogController,
  deleteBlogController,
  getBlogsControler,
  getSingleBlogControler,
  searchControler,
} from "../controller/blog.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = Router();

router.post("/create", authMiddleware, createBlogController);
router.put("/update/:id", authMiddleware, updateBlogController);
router.delete("/delete/:id", authMiddleware, deleteBlogController);
router.get("/search", searchControler);
router.get("/all", getBlogsControler);
router.get("/:id", getSingleBlogControler);

export default router;
