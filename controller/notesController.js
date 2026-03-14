const notesService = require("../service/notesService");

exports.createNote = async (req, res) => {

    try {

        const note = await notesService.createNote({
            title: req.body.title,
            content: req.body.content,
            user: req.user.id
        });

        res.json(note);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }
};

exports.deleteNote = async (req, res) => {

    try {

        await notesService.deleteNote(
            req.params.id,
            req.user.id
        );

        res.json({ message: "Note deleted" });

    } catch (error) {

        res.status(403).json({ message: error.message });

    }
};