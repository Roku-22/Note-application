import express from "express";
import notesRoutes from "./routes/notesRoutes.js"
import { connectDB } from "./config/db.js";

const app = express();

//NOTE: An endpoint is a combination of a URL + HTTP method that lets the cliennt interact witha specific resource
connectDB();


app.use("/api/notes", notesRoutes);


app.listen(5001, () => {
  console.log("Server started on port: 5001");
});

//mongodb+srv://roku_db_user:4X7RFx7FLdAha8bG@cluster0.afjmhqd.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0