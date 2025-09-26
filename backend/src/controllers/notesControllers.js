export function getAllNotes (req,res) {
 res.status(200).send("You just fetched the notes");
}

export function createNote (req,res) {
 res.status(200).json({message:"Note updated created succesfull!"})
}

export function updateNote (req,res) {
 res.status(200).json({message:"Note updated created succesfull!"})
}

export function deleteNote (req,res) {
  res.status(200).json({message:"Note deleted created succesfull!"})
}