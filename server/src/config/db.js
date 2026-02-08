import mongoose from "mongoose";

const connectDB = async (mongoUri) => {
  mongoose.set("strictQuery", true);
  await mongoose.connect(mongoUri);
};

export default connectDB;
