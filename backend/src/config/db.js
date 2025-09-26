import mongoose from "mongoose"

export const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://roku_db_user:4X7RFx7FLdAha8bG@cluster0.afjmhqd.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
    console.log("MONGODB CONNECTED SUCCESSFULLY!");
  } catch (error) {
    console.error("error connecting to MONGODB", error);
    process.exit(1);
  }
};