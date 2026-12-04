const express = require("express");
const router = express.Router();

const notesController = require("../controllers/notesController");

// GET all notes
router.get("/", notesController.getAllNotes);

// GET one note
router.get("/:id", notesController.getNoteById);

// POST create note
router.post("/", notesController.createNote);

// PUT update note
router.put("/:id", notesController.updateNote);

// DELETE note
router.delete("/:id", notesController.deleteNote);

module.exports = router;
