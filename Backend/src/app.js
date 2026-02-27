import express from "express";
import cors from "cors";
import userAuthRouter from "./routers/userAuth.route.js";
import blogRouter from "./routers/blog.route.js";
import cookieParser from "cookie-parser";

const app = express();

app.use(cors());
app.use(cookieParser());
app.use(express.json());

app.use("/user", userAuthRouter);
app.use("/blog", blogRouter);

export default app;
