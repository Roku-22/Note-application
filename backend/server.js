import express from "express";

const app = express();

app.get("/api/notes", (req,res) =>{
  // send the note
  res.status(200).end("You got 5 notes");
});

app.post("/api/notes", (req,res) =>{
  // create the note
  res.status(201).send("Your note has been successfully created");
});

app.listen(5001, () => {
  console.log("Server started on port: 5001");
});