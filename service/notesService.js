const Note = require("../model/Note");

exports.createNote = async (data) => {

    const note = await Note.create(data);

    return note;
};

exports.deleteNote = async (noteId, userId) => {

    const note = await Note.findById(noteId);

    if (!note) {
        throw new Error("Note not found");
    }

    if (note.user.toString() !== userId) {
        throw new Error("Unauthorized");
    }

    await Note.findByIdAndDelete(noteId);

    return true;
};