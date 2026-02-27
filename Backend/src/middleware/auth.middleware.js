import jwt from "jsonwebtoken";
import userModel from "../models/userSchema.js";
const authMiddleware = async function (req, res, next) {
  const { token } = req.cookies;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorised access",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await userModel.findById(decoded.id);

    req.user = user;
    next();
  } catch {
    res.status(401).json({
      message: "Unauthorised access",
    });
  }
};

export default authMiddleware;
