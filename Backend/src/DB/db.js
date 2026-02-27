import mongoose from "mongoose";

const connectDB = async function () {
  try {
    await mongoose.connect(process.env.MONGO_DB_URL);
    console.log("DataBase Connected");
  } catch {
    console.log("Database connection error");
  }
};

export default connectDB;
