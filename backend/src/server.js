import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import ratelimiter from "./middleware/ratelimiter.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT;
//NOTE: An endpoint is a combination of a URL + HTTP method that lets the cliennt interact witha specific resource

//middleware
app.use(express.json()); //this middleware will parse JSON bodies: req.body
//app.use(ratelimiter); need to update upstash credentials for permanent fix
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);


//simple custom middleware
//app.use((req,res,next) =>{
//console.log("We got a new request")
//next()
//})

app.use("/api/notes", notesRoutes);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server started on port:", PORT);
  });
});

//mongodb+srv://roku_db_user:4X7RFx7FLdAha8bG@cluster0.afjmhqd.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
