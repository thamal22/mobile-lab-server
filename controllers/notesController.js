const mongoose = require("mongoose");
const Note = require("../models/Note");

async function getAllNotes(req, res) {
   if (req.query.done === "true") {
    return res.json(await Note.find({ done: true}));
   }
   
    const notes = await Note.find().sort({ createdAt: -1 });
    res.json(notes);
}
async function getNoteById(req, res) {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    const note = await Note.findById(req.params.id);

    if (!note) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    res.json(note);
}

async function createNote(req, res) {
    try {
        const title = req.body?.title;

        if (!title || title.trim() === "") {
            return res.status(400).json({ message: "Title is required" });
        }

        const note = await Note.create({ title: title });

        res.status(201).json(note);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

  async function updateNote(req, res) {
    const id = Number(req.params.id);
    const { title, done } = req.body;

    if (title === undefined && done === undefined) {
        return res.status(400).json({ message: "Request body cannot be empty" });
    }
if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(404).json({ message: "Note not found" });
    }

    const note = await Note.findByIdAndUpdate(
        req.params.id,
        { title, done },
        { returnDocument: "after" });
  

    if (!note) {
        return res.status(404).json({ message: "Note not found" });
    }

    res.json(note);
}

async function deleteNote(req, res) {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(404).json({ message: "Note not found" });
    }

    const note = await Note.findByIdAndDelete(req.params.id);

    if (!note) {
        return res.status(404).json({ message: "Note not found" });
    }

    res.json({ message: "Note deleted" });
}

module.exports = {
    getAllNotes,
    getNoteById,
    createNote,
    updateNote,
    deleteNote
};